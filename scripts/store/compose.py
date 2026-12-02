from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
FN='/home/claude/ordinary/node_modules/@expo-google-fonts/'
TITLE=ImageFont.truetype(FN+'fraunces/600SemiBold/Fraunces_600SemiBold.ttf', 104)
SUB=ImageFont.truetype(FN+'dm-sans/500Medium/DMSans_500Medium.ttf', 48)
W,H=1320,2868
copy={
 'tr':[('Evin, bir bakışta.','Oda skorları ve bugünün işleri tek ekranda.'),
       ('Dağınık odayı\noyunla topla.','Eşyaya dokun, yerine otursun.'),
       ('15 dakikan mı var?','Sana en çok gereken işlerle plan hazır.'),
       ('Kusursuz düzen\nsevenlere.','Hizala, sırala, grupla. Acele yok.'),
       ('Neyin beklediğini\nhep bil.','Geciken işler nazikçe öne çıkar.'),
       ('Haftanı gör.','Süre, seri ve odaların gidişatı.')],
 'en':[('Your home,\nat a glance.','Room scores and today’s jobs on one screen.'),
       ('Tidy a messy room,\none tap at a time.','Tap an item and it finds its place.'),
       ('Got 15 minutes?','A plan built around what needs you most.'),
       ('For lovers of\nperfect order.','Align, sort, group. No rush.'),
       ('Always know\nwhat’s waiting.','Overdue jobs surface, gently.'),
       ('See your week.','Time, streaks and how each room is doing.')],
}
BG=['#F4F1EC','#E7EDE4','#F4F1EC','#EFE5E0','#F4F1EC','#E7EDE4']
for lang in ['tr','en']:
    files=sorted(os.listdir(f'raw/{lang}'))
    os.makedirs(f'out/{lang}',exist_ok=True)
    for i,f in enumerate(files):
        c=Image.new('RGB',(W,H),BG[i]); d=ImageDraw.Draw(c)
        title,sub=copy[lang][i]
        y=150
        for line in title.split('\n'):
            tw=d.textlength(line,font=TITLE); d.text(((W-tw)/2,y),line,font=TITLE,fill='#2B2A28'); y+=124
        y+=20
        tw=d.textlength(sub,font=SUB); d.text(((W-tw)/2,y),sub,font=SUB,fill='#55514A')
        shot=Image.open(f'raw/{lang}/{f}').convert('RGB')
        sw=1040; sh=int(shot.height*sw/shot.width)
        shot=shot.resize((sw,sh),Image.LANCZOS)
        top=y+110
        # shadow
        sd=Image.new('L',(W,H),0); ImageDraw.Draw(sd).rounded_rectangle([(W-sw)//2,top+24,(W+sw)//2,top+sh+24],72,fill=90)
        sd=sd.filter(ImageFilter.GaussianBlur(40)); c.paste(Image.new('RGB',(W,H),'#2B2420'),(0,0),sd)
        # frame
        ImageDraw.Draw(c).rounded_rectangle([(W-sw)//2-14,top-14,(W+sw)//2+14,top+sh+14],86,fill='#2B2A28')
        m=Image.new('L',(sw,sh),0); ImageDraw.Draw(m).rounded_rectangle([0,0,sw-1,sh-1],72,fill=255)
        c.paste(shot,((W-sw)//2,top),m)
        c.save(f'out/{lang}/{i+1:02d}.png')
print('ok')
