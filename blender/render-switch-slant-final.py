import bpy,os
R=os.path.dirname(os.path.abspath(bpy.data.filepath));s=bpy.data.scenes['LUMA / single switch anatomy'];bpy.context.window.scene=s
s.render.resolution_percentage=100;s.cycles.device='CPU';s.cycles.samples=48;s.cycles.use_denoising=True;s.render.threads_mode='FIXED';s.render.threads=3
s.render.filepath=os.path.join(R,'switch-anatomy-slant.png');bpy.ops.render.render(write_still=True)
print('SLANT_FINAL COMPLETE',flush=True)
