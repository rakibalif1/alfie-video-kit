cd /home/user/houses/th; export NODE_PATH=$(npm root -g)
convert hd_least73.jpg -crop 3300x1856+560+560 +repage -resize 2560x street.jpg
convert hd_least73.jpg -crop 1880x2130+620+400 +repage -resize 1400x old.jpg
convert hd_lwest233.jpg -crop 1960x2220+1200+0 +repage -resize 1400x block.jpg
node /home/user/alfie-video-kit/projects/houses/thumbs.mjs
convert houses_A.jpg houses_B.jpg +append -resize 1900x a1.png; convert \( houses_A.jpg houses_B.jpg +append -resize 640x \) \( houses_A.jpg houses_B.jpg +append -resize 336x \) -background black -append a2.png; convert a1.png a2.png -background black -append look.png
