import bpy,os
R=os.path.dirname(os.path.abspath(bpy.data.filepath));scene=bpy.context.scene;scene.frame_set(1)
root=bpy.data.objects['LUMA K65 product'];bpy.ops.object.select_all(action='DESELECT')
def tree(o):
    o.select_set(True)
    for c in o.children:tree(c)
tree(root)
# Temporarily simplify only physical-material output for portable glTF; never save the source blend.
for mat in bpy.data.materials:
    if not mat.use_nodes:continue
    n=mat.node_tree.nodes;l=mat.node_tree.links
    p=next((x for x in n if x.type=='BSDF_PRINCIPLED'),None);out=next((x for x in n if x.type=='OUTPUT_MATERIAL' and x.is_active_output),None)
    if p and out:
        surf=out.inputs.get('Surface')
        if surf and not any(z.from_node==p for z in surf.links):
            for z in list(surf.links):l.remove(z)
            l.new(p.outputs['BSDF'],surf)
        em=p.inputs.get('Emission Strength')
        if em and em.is_linked:
            for z in list(em.links):l.remove(z)
            em.default_value=.2
bpy.ops.export_scene.gltf(filepath=os.path.join(R,'keyboard-v4.glb'),export_format='GLB',use_selection=True,export_animations=True,export_cameras=False,export_lights=False)
print('LUMA_GLB_V4_COMPLETE',flush=True)
