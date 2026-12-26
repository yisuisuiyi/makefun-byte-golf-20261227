import f from'fs';f.writeFileSync('/output/output.txt',`${f.readFileSync(process.argv[2])}`.replace(/(.)(.)/g,'$2$1'))
