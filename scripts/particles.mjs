import sharp from 'sharp'
import {gzipSync} from 'node:zlib'
// Sample a local black-background image into a 16-level particle field.
const samples=await sharp(process.argv[2]).resize(200,200).greyscale().raw().toBuffer()
const levels=Array.from(samples,b=>Math.round(b/17).toString(16)).join('')
console.log('PARTICLE_LEVELS='+gzipSync(levels).toString('base64'))
