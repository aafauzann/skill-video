"""Pendamping produksi Seri Ammar. Baca SKILL.md sebelum digunakan."""
import json
import re
import subprocess
import sys
from fractions import Fraction
from pathlib import Path


def probe(path):
    raw = subprocess.check_output(['ffprobe', '-v', 'error', '-show_streams',
                                   '-of', 'json', str(path)])
    return {s['codec_type']: s for s in json.loads(raw)['streams']}


def part1(path):
    seconds = float(probe(path)['audio']['duration'])
    if not abs(seconds - 142.45) <= 0.1:
        raise SystemExit(f'Audio salah: {seconds:.3f} detik. Periksa amar-1.wav.')
    print('Durasi sesuai timeline Part 1', seconds)


MOODS = {
    'duka': ('syahid wafat menangis duka kehilangan', 'tahan gambar, tarik perlahan', None),
    'tegang': ('ancaman siksa disiksa murka marah takut', 'potong di jeda, dorong pelan', 'angin'),
    'teguh': ('iman beriman sabar teguh bertahan', 'dekatkan pada ekspresi', None),
    'perjalanan': ('pergi menuju tiba berjalan perjalanan', 'geser mengikuti arah perjalanan', 'langkah'),
    'tenang': ('', 'panorama stabil', None),
}


def layout(paths, protect):
    import cv2
    detector = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    boxes = list(protect)
    frames = []
    for path in paths:
        img = cv2.imread(path, 0)
        if img is None or img.shape[0] * 9 != img.shape[1] * 16:
            raise ValueError(f'Butuh frame vertikal 9:16: {path}')
        gray = cv2.resize(img, (540, 960))
        frames.append(gray)
        for x, y, w, h in detector.detectMultiScale(gray, 1.1, 4, minSize=(24, 24)):
            boxes.append([int(2*x-40), int(2*y-h), int(2*w+80), int(3*h+50)])
    candidates = []
    for y in (180, 1300, 480, 990):
        if any(x < 980 and x+w > 76 and top < y+270 and top+h > y for x, top, w, h in boxes):
            continue
        noise = max(f[y//2:y//2+135, 38:490].std() for f in frames)
        candidates.append((float(noise), y))
    return {'avoid': boxes, 'subtitle_y': min(candidates)[1] if candidates else None}


def plan(data):
    scenes = data['scenes']
    end = 0
    cues = []
    for s in scenes:
        a, b = s['start'], s['end']
        if not (0 <= a < b and abs(a-end) <= 0.04 and s['text'].strip()):
            raise ValueError(f'Cek batas atau teks adegan {a}')
        end = b
        words = set(re.findall(r'\w+', s['text'].lower()))
        mood = s.get('mood') or next((k for k, v in MOODS.items() if words.intersection(v[0].split())), 'tenang')
        _, move, fx = MOODS[mood]
        item = dict(start=a, end=b, mood=mood, move=move, sfx=None if s.get('sacred') else fx,
                    review_pacing=b-a > 8 or b-a < 1.2, subtitle_y=None)
        if s.get('frames'):
            item.update(layout(s['frames'], s.get('protect', [])))
        cues.append(item)
    topic = data['topic'].strip()
    return dict(hooks=[f'Apa makna {topic}?', f'Mengapa {topic} dikenang?', topic], cues=cues)


def cover(frame, font, lines, y, target):
    from PIL import Image, ImageDraw, ImageFont
    im = Image.open(frame).convert('RGB')
    if im.width*16 != im.height*9 or not 1 <= len(lines) <= 3 or not 120 <= y <= 1250:
        raise ValueError('Periksa frame 9:16, judul dan posisi')
    im = im.resize((1080, 1920))
    draw = ImageDraw.Draw(im, 'RGBA')
    for dy in range(-100, 120*len(lines)+100):
        alpha = int(170 * min(1, (100+dy)/100, (120*len(lines)+100-dy)/100))
        draw.line((0, y+dy, 1079, y+dy), fill=(28, 18, 12, alpha))
    for i, line in enumerate(lines):
        for size in range(54 if i == 0 and len(lines)>1 else 104, 43, -2):
            face = ImageFont.truetype(font, size)
            if draw.textlength(line, font=face) <= 920:
                break
        else:
            raise ValueError('Ringkas judul')
        draw.text((540, y+60+120*i), line, font=face, anchor='mm', stroke_width=2,
                  stroke_fill='#302013', fill='#F7D36C' if i == len(lines)-1 else '#FFF9EC')
    with open(target, 'xb') as out:
        im.save(out, 'PNG')


def audit(video, audio, data):
    streams = probe(video)
    v, a = streams['video'], streams['audio']
    seconds = float(probe(audio)['audio']['duration'])
    scenes = data['scenes']
    result = plan(data)
    checks = {
        'format': (v['width'], v['height'], Fraction(v['avg_frame_rate']), v['codec_name'],
                   v['pix_fmt'], a['codec_name']) == (1080, 1920, 30, 'h264', 'yuv420p', 'aac'),
        'duration': seconds-.05 <= float(a['duration']) <= float(v['duration'])+.1
                    and seconds-.05 <= float(v['duration']) <= seconds+data.get('tail', 2)+.15,
        'timeline': abs(scenes[-1]['end']-seconds) < .1,
        'layout': all(c['subtitle_y'] is not None for c in result['cues']),
        'opening': 0 < data.get('hook_seconds', 0) <= 3,
    }
    for key in ['sync', 'sources', 'arabic', 'mobile', 'sound']:
        checks[key] = data.get('review', {}).get(key) is True
    return dict(score=10*sum(checks.values()), checks=checks,
                pacing=[c['start'] for c in result['cues'] if c['review_pacing']])


if __name__ == '__main__':
    cmd, *args = sys.argv[1:]
    if cmd == 'part1':
        part1(args[0])
    elif cmd == 'cover':
        frame, font, title, y, output = args
        cover(frame, font, title.split('|'), int(y), output)
    elif cmd in ('plan', 'audit'):
        data = json.loads(Path(args[0]).read_text(encoding='utf-8'))
        report = plan(data) if cmd == 'plan' else audit(args[1], args[2], data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        if cmd == 'audit' and report['score'] < 100:
            sys.exit(1)
    else:
        raise SystemExit('Pilih part1, plan, cover atau audit')
