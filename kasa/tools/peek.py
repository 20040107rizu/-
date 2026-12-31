# quick look at baked geometry: peek.py <crowd.json> <crowd.png> <out.png> [names]
import sys,json,base64; import numpy as np,bpy,math
J=json.load(open(sys.argv[1])); B=base64.b64decode(J['bin']); arr=lambda t,o:np.frombuffer(B,t,o[1],o[0])
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
names=sys.argv[4].split(',') if len(sys.argv)>4 else [c['name'] for c in J['list']]; L=[c for c in J['list'] if c['name'] in names]
mat=bpy.data.materials.new('m'); mat.use_nodes=True; nt=mat.node_tree; bs=nt.nodes['Principled BSDF']; bs.inputs['Roughness'].default_value=.6; im=nt.nodes.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(sys.argv[2]); im.image.alpha_mode='CHANNEL_PACKED'; nt.links.new(im.outputs[0],bs.inputs[0])
sp=float(sys.argv[5]) if len(sys.argv)>5 else 1.55
for k,c in enumerate(L):
    P=arr('<u2',c['pos']).reshape(-1,3)*c['sc']+np.array(c['lo']); I=arr('<u2',c['idx']).reshape(-1,3); U=arr('<u2',c['uv']).reshape(-1,2)/65535 if 'uv' in c else np.zeros((c['nv'],2)); N=arr('i1',c['nrm']).reshape(-1,3)/127
    for v,(oy,rz) in enumerate(((0,.55),(2.0*sp/1.55,3.7))):
        me=bpy.data.meshes.new('x'); Q=np.stack([P[:,0],-P[:,2],P[:,1]],1); me.from_pydata(Q.tolist(),[],I.tolist()); u=me.uv_layers.new(); u.data.foreach_set('uv',np.stack([U[I.ravel(),0],1-U[I.ravel(),1]],1).ravel()); me.polygons.foreach_set('use_smooth',[True]*len(I)); me.normals_split_custom_set_from_vertices(np.stack([N[:,0],-N[:,2],N[:,1]],1).tolist())
        o=bpy.data.objects.new('x',me); o.location=((k-(len(L)-1)/2)*sp,oy,0); o.rotation_euler[2]=rz; me.materials.append(mat)
        if 'col' in c:
            a=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); cc=arr('u1',c['col']).reshape(-1,3)/255; a.data.foreach_set('color',np.c_[cc**2.2,np.ones(len(cc))].ravel()); mm=bpy.data.materials.new('v'); mm.use_nodes=True; b=mm.node_tree.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.45; vc=mm.node_tree.nodes.new('ShaderNodeVertexColor'); vc.layer_name='Col'; mm.node_tree.links.new(vc.outputs[0],b.inputs[0]); me.materials.clear(); me.materials.append(mm)
        bpy.context.scene.collection.objects.link(o)
sc=bpy.context.scene; cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; cam.ortho_scale=(len(L)*sp+.4)*(1 if len(L)>4 else 2.6); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); a=math.radians(38); cz=sp/1.55; co.location=(0,cz-math.cos(a)*60,cz+math.sin(a)*60); co.rotation_euler=(math.pi/2-a,0,0); sc.camera=co
su=bpy.data.lights.new('s','SUN'); su.energy=2.5; su.angle=.3; so=bpy.data.objects.new('s',su); so.rotation_euler=(.7,.4,0); sc.collection.objects.link(so); w=bpy.data.worlds.new('w'); w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.75,.85,1,1); sc.world=w
sc.render.engine='CYCLES'; sc.cycles.samples=12; sc.cycles.use_denoising=False; sc.render.resolution_x=1800; sc.render.resolution_y=int(1800*4.6/(len(L)*sp+.4)) if len(L)>4 else 900; sc.view_settings.view_transform='Standard'; sc.render.filepath=sys.argv[3]; bpy.ops.render.render(write_still=True)
