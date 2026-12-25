# توحيد كتابة الأسماء (unify.txt): بيستعمله build_hist.py على كل نص المكتبة، وgen_mj.py على «المنهاج»
import re,os
P=re.compile(r'^(?:و|ف)?(?:ب|ل|ك)?(?:ال|ل)?$')
def load(path=None):
    path=path or os.path.join(os.path.dirname(os.path.abspath(__file__)),'unify.txt');M=[]
    for l in open(path,encoding='utf8'):
        l=l.rstrip('\n')
        if not l or l[0]=='#': continue
        a,b=l.split('=');M.append((a,b))
    return M
def isl(c): return '\u0621'<=c<='\u0652' or '\u0670'<=c<='\u06D3'
def apply(s,M,cnt=None):
    for a,b in M:
        # الأسماء من كلمتين: المسافة ممكن تكون مسبوقة بـ\ (جوّا regex)
        for a1,b1 in ([(a,b)] if ' ' not in a else [(a,b),(a.replace(' ','\\ '),b.replace(' ','\\ '))]):
            i=s.find(a1)
            if i<0: continue
            out=[];last=0
            while i>=0:
                e=i+len(a1);j=i
                while j>0 and isl(s[j-1]) and i-j<6: j-=1
                if (e>=len(s) or not isl(s[e])) and P.match(s[j:i]):
                    out.append(s[last:i]);out.append(b1);last=e
                    if cnt is not None: cnt[a]=cnt.get(a,0)+1
                i=s.find(a1,e)
            if last: out.append(s[last:]);s=''.join(out)
    return s
