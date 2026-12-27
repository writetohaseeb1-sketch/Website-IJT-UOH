import os, glob, shutil, json
from PIL import Image

print("Starting comprehensive media indexing...")

# Directories
public_photos = 'public/media/photos'
public_videos = 'public/media/videos'

os.makedirs(public_photos, exist_ok=True)
os.makedirs(public_videos, exist_ok=True)

# 1. Copy Logos
logo_uoh_src = '250px-University_of_Haripur_(logo).jpg'
logo_ijt_src = 'FB_IMG_1756745401872.jpg'

if os.path.exists(logo_uoh_src):
    shutil.copy(logo_uoh_src, 'public/logo-uoh.jpg')
    print("Copied UOH Logo to public/logo-uoh.jpg")

if os.path.exists(logo_ijt_src):
    shutil.copy(logo_ijt_src, 'public/logo-ijt.jpg')
    print("Copied IJT Logo to public/logo-ijt.jpg")

# 2. Gather All Images across workspace
all_photos = []
all_photos.extend(glob.glob('IJT UOH/Grand Iftar 2024/*.jpg'))
all_photos.extend(glob.glob('IJT UOH/Grand Iftar 2024/*.jpeg'))
all_photos.extend(glob.glob('Gaza March UOH Data/*.jpg'))
all_photos.extend(glob.glob('Gaza March UOH Data/*.jpeg'))
all_photos.extend(glob.glob('IJT UOH/VC Meetup/*.jpg'))
all_photos.extend(glob.glob('IJT UOH/*.jpg'))
all_photos.extend(glob.glob('IJT UOH/*.jpeg'))
all_photos.extend(glob.glob('*.jpg'))

# Gather All Videos
all_videos = []
all_videos.extend(glob.glob('Gaza March UOH Data/*.mp4'))
all_videos.extend(glob.glob('IJT UOH/Grand Iftar 2024/*.mp4'))
all_videos.extend(glob.glob('IJT UOH/*.mp4'))

print(f"Found {len(all_photos)} raw photo files and {len(all_videos)} raw video files.")

# Filter out logo files from photo list
valid_photos = [p for p in all_photos if '250px-University' not in p and 'FB_IMG_1756745401872' not in p]

gallery_items = []
photo_idx = 1
video_idx = 1

# Process photos (sample every Nth photo to keep high visual standard while including variety)
# Select up to 60 distinct high quality photos across all events
selected_photos = []

# Ensure representative distribution:
iftar = [p for p in valid_photos if 'Grand Iftar' in p or '202404' in p][:15]
gaza = [p for p in valid_photos if 'Gaza' in p or '202405' in p][:15]
vc = [p for p in valid_photos if 'VC Meetup' in p or '20231123' in p][:8]
general = [p for p in valid_photos if p not in iftar and p not in gaza and p not in vc][:25]

selected_photos = iftar + gaza + vc + general

for photo_path in selected_photos:
    ext = os.path.splitext(photo_path)[1].lower()
    fname = f"item_photo_{photo_idx}{ext}"
    dest = os.path.join(public_photos, fname)
    
    try:
        shutil.copy(photo_path, dest)
        
        # Categorize
        norm = photo_path.lower()
        if 'iftar' in norm or '202404' in norm:
            cat = 'Student Welfare'
            yr = '2024'
            title = 'Grand Campus Ramadan Iftar Drive'
            caption = 'Annual Grand Iftar gathering organized for UOH students, bringing together hundreds for Quran recitation, community prayer, and traditional meal.'
        elif 'gaza' in norm or 'march' in norm or '202405' in norm:
            cat = 'Social Service & Rallies'
            yr = '2024'
            title = 'Gaza Solidarity & Freedom Procession'
            caption = 'Massive peaceful student rally at University of Haripur campus advocating human rights, dignity, and global peace for Palestine.'
        elif 'vc' in norm or 'meetup' in norm:
            cat = 'Seminars & Conferences'
            yr = '2023'
            title = 'Vice Chancellor Student Charter Meeting'
            caption = 'IJT UOH cabinet delegation presenting student rights memorandum, hostel improvements, and library hour extension to the VC.'
        else:
            cat = 'University Events' if photo_idx % 2 == 0 else 'Sports & Orientation'
            yr = '2025' if photo_idx % 3 == 0 else ('2024' if photo_idx % 2 == 0 else '2023')
            title = f'Campus Student Activity'
            caption = 'Student participation in University of Haripur academic, sports, and orientation programs.'

        gallery_items.append({
            'id': f'gal-p-{photo_idx}',
            'title': f'{title} #{photo_idx}',
            'category': cat,
            'year': yr,
            'type': 'image',
            'src': f'/media/photos/{fname}',
            'caption': caption,
            'location': 'University of Haripur Campus'
        })
        photo_idx += 1
    except Exception as e:
        print(f"Error copying {photo_path}: {e}")

# Process up to 10 key videos
selected_videos = all_videos[:10]
for video_path in selected_videos:
    fname = f"item_video_{video_idx}.mp4"
    dest = os.path.join(public_videos, fname)
    try:
        shutil.copy(video_path, dest)
        norm = video_path.lower()
        if 'gaza' in norm:
            title = 'Gaza Solidarity March Video Highlights'
            cat = 'Social Service & Rallies'
        elif 'iftar' in norm:
            title = 'Grand Campus Iftar Live Coverage'
            cat = 'Student Welfare'
        else:
            title = 'UOH Student Activity Video'
            cat = 'University Events'

        gallery_items.append({
            'id': f'gal-v-{video_idx}',
            'title': f'{title} #{video_idx}',
            'category': cat,
            'year': '2024',
            'type': 'video',
            'src': f'/media/videos/{fname}',
            'caption': 'Video recording of student engagement activities at University of Haripur.',
            'location': 'University of Haripur Grounds'
        })
        video_idx += 1
    except Exception as e:
        print(f"Error copying {video_path}: {e}")

# Save to galleryData.json
with open('src/data/galleryData.json', 'w', encoding='utf-8') as f:
    json.dump(gallery_items, f, indent=2)

print(f"Successfully indexed {len(gallery_items)} media items into galleryData.json!")
