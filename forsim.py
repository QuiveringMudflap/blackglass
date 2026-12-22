# Marks a device build as a simulator build. Not one instruction changes, only the "made for" label.
import struct, sys
d = bytearray(open(sys.argv[1], 'rb').read()); off = 32; hit = 0
for _ in range(struct.unpack_from('<I', d, 16)[0]):
    cmd, size = struct.unpack_from('<II', d, off)
    if cmd == 0x32: struct.pack_into('<I', d, off + 8, 7); hit += 1
    off += size
assert hit == 1
open(sys.argv[2], 'wb').write(d)
