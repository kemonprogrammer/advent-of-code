#! /snap/bin/pypy3 
import sys 
from collections import Counter 
D = sys.stdin.read().strip()
ans = 0 
for line in D.splitlines():
    C = set(line)-{'?'}
    L = len(line)
    for d in range(1,L+1): 
        ok = True 
        HAVE = {i: set() for i in range(d)}
        for i in range(L): 
            HAVE[i%d].add(line[i]) 
        for k,vs in HAVE.items():
            vs.discard('?')
            if len(vs)>1:
               ok = False 
        if ok:
            print(line,d)
            ans += d 
            break 
print(ans)
