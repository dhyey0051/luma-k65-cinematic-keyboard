import bpy,os
R=os.path.dirname(os.path.abspath(__file__))
scene=bpy.context.scene
p=bpy.context.preferences.addons['cycles'].preferences
p.compute_device_type='OPTIX';p.get_devices()
for d in p.devices:d.use='5050' in d.name and d.type=='OPTIX'
assert any(d.use for d in p.devices), 'No approved RTX 5050 device'
print('LUMA_RENDER_DEVICE', [(d.name,d.type,d.use) for d in p.devices], flush=True)
scene.cycles.device='GPU';scene.cycles.samples=24;scene.cycles.use_denoising=True
scene.render.resolution_x=1920;scene.render.resolution_y=1080;scene.render.resolution_percentage=100;scene.render.fps=24
scene.render.filepath=os.path.join(R,'frames-v4','f_')
scene.frame_start=1;scene.frame_end=480
# Each frame belongs to the same camera, lights and model. Frames are resumable.
for f in range(1,481):
    fp=os.path.join(R,'frames-v4',f'f_{f:04d}.png')
    if os.path.exists(fp) and os.path.getsize(fp)>1000:continue
    scene.frame_set(f);scene.render.filepath=fp;bpy.ops.render.render(write_still=True)
    print(f'LUMA_FRAME {f}/480',flush=True)
print('LUMA_RENDER_COMPLETE',flush=True)



