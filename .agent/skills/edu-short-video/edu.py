"""Alat produksi slide edukasi. Baca skill.md untuk format masukan."""
import hashlib
import json
import math
import re
import subprocess
import sys
from fractions import Fraction
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont


def probe(file):
    output = subprocess.check_output(['ffprobe', '-v', 'error', '-show_streams',
                                      '-of', 'json', file])
    return {s['codec_type']: s for s in json.loads(output)['streams']}


def fingerprint(file):
    with open(file, 'rb') as f:
        return hashlib.file_digest(f, 'sha256').hexdigest()


def fit(text, font, avoid):
    # Two lines, using the actual Latin font and a fixed margin for UI.
    for size in range(68, 45, -2):
        face = ImageFont.truetype(font, size)
        lines = []
        for word in text.split():
            if not lines or face.getlength(lines[-1]+' '+word) > 844:
                lines.append(word)
            else:
                lines[-1] += ' '+word
        if len(lines) > 2 or any(face.getlength(line) > 844 for line in lines):
            continue
        height = math.ceil(size*1.55)*len(lines)+28
        for y in (1280, 1040, 760, 480, 240):
            if any(x < 960 and x+w > 52 and top < y+height+24 and top+h > y-24
                   for x, top, w, h in avoid):
                continue
            return dict(box=[76, y, 860, height], fontSize=size, lines=lines)
    return None


def frame(t):
    return math.ceil(t*30-1e-7)


def plan(data):
    audio = data['audio']
    seconds = float(probe(audio)['audio']['duration'])
    digest = fingerprint(audio)
    if data.get('audioSha256', digest) != digest:
        raise ValueError('Rekaman berubah. Sinkronkan ulang.')
    topic = data['topic'].strip()
    result = dict(audioSha256=digest, fps=30, duration=seconds, marks=[0],
                  hooks=[topic+'?', 'Bagaimana menerapkan '+topic+'?',
                         'Apa kunci '+topic+'?'], slides=[], warnings=[])
    for i, slide in enumerate(data['slides'], 1):
        a, b = slide['start'], slide['end']
        if frame(a) != result['marks'][-1] or frame(b) <= frame(a):
            raise ValueError(f'Batas slide {i} bertumpuk atau terputus')
        result['marks'].append(frame(b))
        words = []
        prev = a
        for w in slide['words']:
            start, end, token = w['start'], w['end'], w['word'].strip()
            if not (prev <= start < end <= b and frame(start) < frame(b) and token):
                raise ValueError(f'Periksa waktu kata {token} pada slide {i}')
            if start-prev > 8:
                result['warnings'].append([i, 'Tinjau jeda', prev])
            words.append(dict(word=token, frame=frame(start), endFrame=frame(end)))
            prev = end
        if not words:
            raise ValueError(f'Waktu kata belum tersedia pada slide {i}')
        text = ' '.join(w['word'] for w in words)
        layout = {'urutan':'alur', 'syarat':'daftar', 'dalil':'RTL',
                  'banding':'dua sisi', 'batas':'ilustrasi'}.get(slide['kind'], 'fokus')
        hidden = text.casefold() == slide['title'].strip().casefold()
        arabic = bool(re.search(r'[\u0600-\u06ff]', text))
        position = None if hidden or arabic else fit(text, data['font'], slide.get('avoid', []))
        if not hidden and not position:
            result['warnings'].append([i, 'Ukur RTL manual' if arabic else 'Pecah frasa atau geser objek'])
        if len(text)/(b-words[0]['frame']/30) > 18:
            result['warnings'].append([i, 'Periksa kecepatan baca'])
        if b-a >= 8:
            result['warnings'].append([i, 'Tinjau perkembangan visual'])
        result['slides'].append(dict(layout=layout, words=words, subtitle=position,
                                     duplicate=hidden, startFrame=frame(a), endFrame=frame(b)))
    if not result['slides'] or abs(result['marks'][-1]-frame(seconds)) > 1:
        raise ValueError('Akhir timeline tidak sesuai durasi audio')
    return result


def cover(data, target):
    im = Image.new('RGB', (1080, 1920), '#EAE0CC')
    draw = ImageDraw.Draw(im)
    draw.line((90, 615, 330, 615), '#7B4C16', 10)
    draw.text((90, 660), 'KAJIAN', font=ImageFont.truetype(data['font'], 48), fill='#185549')
    title = data['topic'].strip()
    if not title or re.search(r'[\u0600-\u06ff]', title):
        raise ValueError('Gunakan judul Latin atau tata Arab dengan Amiri di Remotion')
    for size in range(114, 55, -2):
        font = ImageFont.truetype(data['font'], size)
        lines = []
        for word in title.split():
            if not lines or font.getlength(lines[-1]+' '+word) > 890:
                lines.append(word)
            else:
                lines[-1] += ' '+word
        if len(lines) <= 3 and all(font.getlength(l) <= 890 for l in lines):
            break
    else:
        raise ValueError('Ringkas judul sampul')
    draw.multiline_text((90, 780), '\n'.join(lines), font=font, fill='#23201B', spacing=22)
    logo = Path('public/images/watermark-mn-dark.png')
    if logo.exists():
        mn = Image.open(logo).convert('RGBA')
        mn.thumbnail((68, 100))
        im.paste(mn, (950, 1856-mn.height), mn)
    else:
        print('Tambahkan MN asli sebelum publikasi', file=sys.stderr)
    with open(target, 'xb') as out:
        im.save(out, 'PNG')


def audit(data, timeline, video):
    current = plan(data)
    streams = probe(video)
    v, a = streams['video'], streams['audio']
    log = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', video, '-vf',
                          'scale=270:480,blackdetect=d=0.4:pix_th=0.08', '-an', '-f', 'null', '-'],
                         check=True, stderr=subprocess.PIPE, text=True).stderr
    black = re.findall(r'black_start:[^\n]+', log)
    duration = current['duration']
    checks = dict(format=(v['width'], v['height'], v['codec_name'], v['pix_fmt'],
                          a['codec_name'], Fraction(v['avg_frame_rate'])) ==
                         (1080, 1920, 'h264', 'yuv420p', 'aac', 30),
                  duration=all(abs(float(s['duration'])-duration) <= .1 for s in (v, a)),
                  timeline=current == timeline, visible=not black,
                  layout=all(s['duplicate'] or s['subtitle'] is not None or
                             (s['layout']=='RTL' and data.get('review', {}).get('arabic') is True)
                             for s in current['slides']))
    for key in ('sync','arabic','mobile','content','sound'):
        checks[key] = data.get('review', {}).get(key) is True
    return dict(score=sum(checks.values())*10, checks=checks, black=black, warnings=current['warnings'])


if __name__ == '__main__':
    cmd, source, *args = sys.argv[1:]
    data = json.loads(Path(source).read_text(encoding='utf8'))
    if cmd == 'cover':
        cover(data, *args)
    elif cmd in ('plan', 'audit'):
        report = plan(data) if cmd == 'plan' else audit(data, json.loads(Path(args[0]).read_text()), args[1])
        print(json.dumps(report, ensure_ascii=False, indent=2))
        if cmd == 'audit' and report['score'] < 100:
            sys.exit(1)
    else:
        raise SystemExit('Pilih plan, cover atau audit')
