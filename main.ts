import f from'fs'
f.writeFileSync('/output/output.txt',`${f.readFileSync(process.argv[2])}`.replace(/([^\n])([^\n])/gu,'$2$1'))
