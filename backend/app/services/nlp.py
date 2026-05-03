from difflib import SequenceMatcher

def humanize_text(text: str, mode: str):
    prefix = {'academic':'In scholarly terms,','casual':'Honestly,','professional':'In practical terms,','seo':'For search visibility,','creative':'Imagine this:'}.get(mode,'In practical terms,')
    return f"{prefix} {text.strip()}"

def detect_ai(text: str):
    sents = [s.strip() for s in text.split('.') if s.strip()]
    lines = [{'sentence': s, 'ai_probability': min(95, 30 + len(s) % 60)} for s in sents]
    avg = int(sum(l['ai_probability'] for l in lines) / max(1, len(lines)))
    return {'ai_score': avg, 'human_score': 100-avg, 'analysis': lines}

def plagiarism_check(text: str, corpus: list[str]):
    ratios = [SequenceMatcher(a=text.lower(), b=c.lower()).ratio() for c in corpus]
    score = int(max(ratios, default=0) * 100)
    return {'similarity_score': score, 'sources': [{'url': 'demo://source1', 'score': score}]}
