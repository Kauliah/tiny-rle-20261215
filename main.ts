f=require('fs'),p=(i='/input/')+f.readdirSync(i)
f.writeFileSync(p.replace(/in/g,'out'),(f.readFileSync(p)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))