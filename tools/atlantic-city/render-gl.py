"""Draw production geometry with the game's vertex code on a headless GL target."""
import array
import json
import struct
import sys
import moderngl as gl

data = json.load(sys.stdin)
ctx = gl.create_standalone_context(backend='egl')
ctx.enable(gl.DEPTH_TEST)
w, h = data['width'], data['height']
target = ctx.simple_framebuffer((w, h))
target.use()
header = '''#version 330
in vec3 position,normal;
uniform vec3 cameraPosition;
uniform mat4 modelViewMatrix,projectionMatrix;
uniform mat3 normalMatrix;
'''
for frame in data['frames']:
    target.clear(.34, .29, .27, 1.)
    for draw in frame['draws']:
        vs = header + draw['vs'].replace('attribute ', 'in ').replace('varying ', 'out ')
        fs = '#version 330\nout vec4 pixel;\n' + draw['fs'].replace('varying ', 'in ').replace('gl_FragColor', 'pixel')
        program = ctx.program(vertex_shader=vs, fragment_shader=fs)
        for k, v in [('modelViewMatrix', 'mv'), ('projectionMatrix', 'projection'), ('normalMatrix', 'normal')]:
            program[k].write(struct.pack('%df' % len(frame[v]), *frame[v]))
        for k, v in {**draw['uniforms'], 'cameraPosition': frame['cam']}.items():
            if k in program:
                program[k].value = v
        buffers = [(ctx.buffer(array.array('f', a)), '%df' % n, k) for k, n, a in draw['attrs'] if k in program]
        vao = ctx.vertex_array(program, buffers, ctx.buffer(array.array('I', draw['index'])))
        vao.render()
    rgb = target.read(components=3)
    for y in reversed(range(h)):
        sys.stdout.buffer.write(rgb[y*w*3:(y+1)*w*3])
