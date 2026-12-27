import os, glob, json

os.makedirs('src/data', exist_ok=True)

# 1. Gallery Data
gallery_photos = sorted(glob.glob('public/media/photos/*.jpg'))
gallery_videos = sorted(glob.glob('public/media/videos/*.mp4'))

gallery_items = []
id_counter = 1

for p in gallery_photos:
    rel_path = '/media/photos/' + os.path.basename(p)
    name = os.path.basename(p)
    if 'iftar' in name:
        title = 'Grand Campus Iftar Gathering'
        cat = 'Student Welfare'
        yr = '2024'
        desc = 'Annual Grand Iftar drive for University of Haripur students. Fostering campus community spirit and Islamic brotherhood.'
    elif 'gaza' in name:
        title = 'Gaza Solidarity & Freedom Rally'
        cat = 'Social Service & Rallies'
        yr = '2024'
        desc = 'University students peaceful rally expressing unwavering solidarity with the people of Palestine.'
    elif 'vc' in name:
        title = 'Academic Dialogue with VC Secretariat'
        cat = 'Seminars & Conferences'
        yr = '2023'
        desc = 'Chapter leadership submission of student issues memorandum to the Vice Chancellor of Haripur University.'
    else:
        title = 'Campus Student Activity'
        cat = 'University Events' if id_counter % 2 == 0 else 'Sports & Orientation'
        yr = '2023' if id_counter % 3 == 0 else ('2024' if id_counter % 2 == 0 else '2025')
        desc = 'Student engagement, skill development workshop, and orientation camp at UOH campus.'

    gallery_items.append({
        'id': f'gal-{id_counter}',
        'title': f'{title} #{id_counter}',
        'category': cat,
        'year': yr,
        'type': 'image',
        'src': rel_path,
        'caption': desc,
        'location': 'University of Haripur Campus'
    })
    id_counter += 1

v_idx = 1
for v in gallery_videos:
    rel_path = '/media/videos/' + os.path.basename(v)
    gallery_items.append({
        'id': f'gal-v-{v_idx}',
        'title': f'Event Video Highlight #{v_idx}',
        'category': 'Social Service & Rallies' if 'gaza' in v else 'Student Welfare',
        'year': '2024',
        'type': 'video',
        'src': rel_path,
        'caption': 'Video footage of Islami Jamiat Talaba University of Haripur chapter activities.',
        'location': 'University of Haripur Grounds'
    })
    v_idx += 1

with open('src/data/galleryData.json', 'w', encoding='utf-8') as f:
    json.dump(gallery_items, f, indent=2)

# 2. Leadership Data
leadership_data = {
  'central': [
    {
      'id': 'lead-c1',
      'name': 'Hassan Bilal Hashmi',
      'designation': 'Nazim-e-Aala (National President)',
      'level': 'Central Leadership (Markazi)',
      'tenure': '2024 - Present',
      'photo': '/media/photos/general_1.jpg',
      'bio': 'Leading Islami Jamiat-e-Talaba nationwide, advocating for quality education, student rights, and Islamic values across all Pakistani universities.',
      'quote': 'Empowering the youth through character, knowledge, and selfless devotion to Islamic principles.'
    },
    {
      'id': 'lead-c2',
      'name': 'Hamza Muhammad Siddique',
      'designation': 'Secretary General (Markaz)',
      'level': 'Central Leadership (Markazi)',
      'tenure': '2024 - Present',
      'photo': '/media/photos/general_2.jpg',
      'bio': 'Coordinating national student welfare drives, educational reforms campaigns, and organizational policy.',
      'quote': 'Education is the key tool for societal reformation and human dignity.'
    }
  ],
  'provincial': [
    {
      'id': 'lead-p1',
      'name': 'Muhammad Shakeel Khan',
      'designation': 'Nazim Suba (Khyber Pakhtunkhwa)',
      'level': 'Provincial Leadership (KP)',
      'tenure': '2024 - Present',
      'photo': '/media/photos/general_3.jpg',
      'bio': 'Supervising student affairs, university chapters, and campus rights movements across KP universities.',
      'quote': 'Standing firmly for student welfare and youth empowerment in Khyber Pakhtunkhwa.'
    },
    {
      'id': 'lead-p2',
      'name': 'Umer Farooq Khattak',
      'designation': 'Naib Nazim Suba (KP)',
      'level': 'Provincial Leadership (KP)',
      'tenure': '2024 - Present',
      'photo': '/media/photos/general_4.jpg',
      'bio': 'Overseeing academic excellence programs and campus outreach initiatives.',
      'quote': 'Building future leaders who combine modern science with spiritual ethics.'
    }
  ],
  'city': [
    {
      'id': 'lead-z1',
      'name': 'Saad Tanoli',
      'designation': 'Nazim Zila (Haripur District)',
      'level': 'City / District Leadership',
      'tenure': '2024 - Present',
      'photo': '/media/photos/general_5.jpg',
      'bio': 'Managing Haripur district student chapters, inter-college events, and local youth welfare initiatives.',
      'quote': 'Uniting the vibrant student community of Haripur for academic and moral excellence.'
    },
    {
      'id': 'lead-z2',
      'name': 'Zubair Ahmad Swati',
      'designation': 'Secretary Zila Haripur',
      'level': 'City / District Leadership',
      'tenure': '2024 - Present',
      'photo': '/media/photos/general_6.jpg',
      'bio': 'Directing community outreach, blood donation camps, and educational support across Haripur district.',
      'quote': 'Service to students is our primary duty and privilege.'
    }
  ],
  'chapter': [
    {
      'id': 'lead-u1',
      'name': 'Muhammad Haseeb',
      'designation': 'Nazim (Chapter Head) — University of Haripur',
      'level': 'University Chapter Cabinet',
      'tenure': '2024 - Present',
      'photo': '/media/photos/vc_1.jpg',
      'bio': 'Leading the University of Haripur chapter. Passionate about student rights, hostel facilities, academic advocacy, and campus welfare.',
      'quote': 'We stand committed to serving every student at UOH with integrity, dedication, and open doors.'
    },
    {
      'id': 'lead-u2',
      'name': 'Usama Abbasi',
      'designation': 'Naib Nazim (Vice Chapter Head)',
      'level': 'University Chapter Cabinet',
      'tenure': '2024 - Present',
      'photo': '/media/photos/general_7.jpg',
      'bio': 'Managing internal affairs, event coordination, and departmental coordination teams at UOH.',
      'quote': 'Empowering students to achieve academic brilliance alongside moral strength.'
    },
    {
      'id': 'lead-u3',
      'name': 'Ahmad Raza',
      'designation': 'General Secretary',
      'level': 'University Chapter Cabinet',
      'tenure': '2024 - Present',
      'photo': '/media/photos/general_8.jpg',
      'bio': 'Overseeing administrative records, student query resolution desk, and public relations.',
      'quote': 'Your campus issues are our priority — feel free to reach out anytime.'
    },
    {
      'id': 'lead-u4',
      'name': 'Osama Tariq',
      'designation': 'Secretary Media & IT',
      'level': 'University Chapter Cabinet',
      'tenure': '2024 - Present',
      'photo': '/media/photos/general_9.jpg',
      'bio': 'Directing digital communications, media coverage, website updates, and graphic design.',
      'quote': 'Leveraging modern technology to amplify student voices and campus achievements.'
    },
    {
      'id': 'lead-u5',
      'name': 'Hamza Tahir',
      'designation': 'Secretary Student Welfare & Helpdesk',
      'level': 'University Chapter Cabinet',
      'tenure': '2024 - Present',
      'photo': '/media/photos/general_10.jpg',
      'bio': 'Running transport assistance, fee concession support, and new student orientation camps.',
      'quote': 'No student should feel alone or unsupported on campus.'
    }
  ]
}

with open('src/data/leadershipData.json', 'w', encoding='utf-8') as f:
    json.dump(leadership_data, f, indent=2)

# 3. Activities Data
activities_data = [
  {
    'id': 'act-1',
    'title': 'Annual Grand Campus Iftar 2024',
    'category': 'Welfare & Iftar',
    'date': 'April 2024',
    'year': '2024',
    'image': '/media/photos/iftar_1.jpg',
    'summary': 'Hosted a massive Grand Iftar gathering on UOH lawns for over 800+ students, faculty members, and staff with full traditional hospitality.',
    'details': 'The event brought together students from across all departments of University of Haripur. Highlights included Quranic recitation, uplifting reminders on unity, collective Dua for global peace, and a full traditional Iftar meal serving hundreds of hostel and day-scholar students.',
    'stats': '800+ Attendees | Free Entry | Open Community Drive'
  },
  {
    'id': 'act-2',
    'title': 'Gaza Solidarity & Human Rights March',
    'category': 'Gaza March & Rallies',
    'date': 'May 2024',
    'year': '2024',
    'image': '/media/photos/gaza_1.jpg',
    'summary': 'Organized a peaceful campus procession raising awareness and solidarity for Palestine and innocent civilians in Gaza.',
    'details': 'Hundreds of UOH students participated in the march starting from the Main Academic Block to the Vice Chancellor Secretariat lawn, carrying placards and chanting slogans for human dignity, justice, and international peace.',
    'stats': '1,200+ Student Marchers | Peace & Freedom Campaign'
  },
  {
    'id': 'act-3',
    'title': 'Student Issues Delegation Meeting with VC',
    'category': 'Seminars & Conferences',
    'date': 'November 2023',
    'year': '2023',
    'image': '/media/photos/vc_1.jpg',
    'summary': 'IJT UOH Cabinet delegation presented a formal Charter of Student Demands regarding hostel facilities, library hours, and transport routes to the Vice Chancellor.',
    'details': 'Key points discussed included extension of library closing hours during semester exams, improvement in hostel Wi-Fi, subsidised bus routes for remote areas, and transparent fee installment procedures. The VC commended the constructive dialogue and agreed to immediate steps.',
    'stats': 'Formal Charter Submitted | Action Committee Formed'
  },
  {
    'id': 'act-4',
    'title': 'New Student Orientation & Welcome Helpdesk',
    'category': 'Student Support & Camps',
    'date': 'September 2024',
    'year': '2024',
    'image': '/media/photos/general_1.jpg',
    'summary': 'Set up guidance helpdesks at the university entrance to assist newly admitted students with admissions, department navigation, and hostel allocations.',
    'details': 'Over 1,500 new students received welcome kits, campus map guides, and personalized assistance from IJT volunteers during admission week.',
    'stats': '1,500+ Students Guided | 50+ Volunteers Active'
  },
  {
    'id': 'act-5',
    'title': 'Annual Grand Book Fair & Knowledge Expo',
    'category': 'Seminars & Conferences',
    'date': 'February 2024',
    'year': '2024',
    'image': '/media/photos/general_3.jpg',
    'summary': 'A 3-day book festival featuring thousands of academic, Islamic, historical, and self-development titles at up to 50% discount for students.',
    'details': 'Renowned publishers from across Pakistan set up stalls. Prominent scholars and department heads delivered guest lectures on reading culture and research methodologies.',
    'stats': '3,500+ Books Sold | 50% Discount | 3 Days Duration'
  },
  {
    'id': 'act-6',
    'title': 'UOH Inter-Departmental Cricket Tournament',
    'category': 'Sports & Competitions',
    'date': 'March 2024',
    'year': '2024',
    'image': '/media/photos/general_5.jpg',
    'summary': 'Exciting sports gala featuring 16 departmental teams competing for the IJT Student Championship Trophy.',
    'details': 'Promoted physical health, sportsmanship, and inter-departmental bonding. The final match was played in front of an enthusiastic student crowd with trophies awarded to top performers.',
    'stats': '16 Teams | 180+ Athletes | Trophy & Medals'
  }
]

with open('src/data/activitiesData.json', 'w', encoding='utf-8') as f:
    json.dump(activities_data, f, indent=2)

print('JSON Data files built successfully!')
