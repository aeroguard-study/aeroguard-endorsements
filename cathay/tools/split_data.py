#!/usr/bin/env python3
"""Split the tracker data (D.json, the object the tracker page calls D) into the files the data service serves.

  python3 split_data.py D.json out/

Writes:
  out/full.json            {"data": D}                      for management
  out/ip/<ip key>.json     {"data": {"ipb": {...one IP}}}   for each instructor
  out/users-template.csv   email,role,ipkey,name            fill in and load into the Cathay Users list
Nothing here is ever committed to the website repository.
"""
import json, os, sys
src, out = sys.argv[1], sys.argv[2]
d = json.load(open(src))
os.makedirs(os.path.join(out, 'ip'), exist_ok=True)
json.dump({'data': d}, open(os.path.join(out, 'full.json'), 'w'), separators=(',', ':'))
rows = ['email,role,ipkey,name']
for ip in d['ipb']['ips']:
    json.dump({'data': {'ipb': dict(d['ipb'], ips=[ip])}}, open(os.path.join(out, 'ip', ip['k'] + '.json'), 'w'), separators=(',', ':'))
    rows.append(f",instructor,{ip['k']},\"{ip['n']}\"")
open(os.path.join(out, 'users-template.csv'), 'w').write('\n'.join(rows) + '\n')
print('ips:', len(d['ipb']['ips']))
