import subprocess,os
M="car_insurance_hacks_for_newcomers_collage_hyperframes_chatterbox_MASTER.mp4"
os.makedirs("shorts",exist_ok=True)
cuts=[("short1_hook_nothing_back",0.0,24.5),("short2_fronting_titanic",150.0,182.0),("short3_ghost_brokers",205.0,233.0)]
for n,a,b in cuts:
    d=b-a
    f=f"[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=30[bg];[b]scale=1080:-2[fg];[bg][fg]overlay=(W-w)/2:(H-h)/2[v]"
    subprocess.run(["ffmpeg","-v","error","-y","-ss",str(a),"-t",str(d),"-i",M,"-filter_complex",f,"-map","[v]","-map","0:a","-c:v","libx264","-crf","23","-preset","veryfast","-c:a","aac","-b:a","160k","-af",f"afade=t=out:st={d-0.5}:d=0.5","-movflags","+faststart",f"shorts/{n}.mp4"],check=True)
    print(n,d)
