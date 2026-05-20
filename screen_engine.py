import sys
import json
import re
from pypdf import PdfReader
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def clean_text(raw_text):
    text = raw_text.lower()
    text = re.sub(r'http\S+\s*', ' ', text)
    text = re.sub(r'RT|cc', ' ', text)
    text = re.sub(r'#\S+', ' ', text)
    text = re.sub(r'@\S+', ' ', text)
    text = re.sub(r'[^\w\s]', ' ', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def extract_pdf_content(file_path):
    text_buffer = ""
    try:
        reader = PdfReader(file_path)
        for page in reader.pages:
            text_buffer += page.extract_text() or ""
    except Exception as e:
        print(json.dumps({"error": f"PDF Reader crash: {str(e)}"}))
        sys.exit(1)
    return text_buffer

def main():
    if len(sys.argv) < 3:
        print(json.dumps({"error": "Insufficient stream arguments sent to python context."}))
        sys.exit(1)

    resume_path = sys.argv[1]
    job_description = sys.argv[2]

    resume_text = clean_text(extract_pdf_content(resume_path))
    job_text = clean_text(job_description)

    corpus = [resume_text, job_text]
    vectorizer = TfidfVectorizer(stop_words='english')
    
    try:
        tfidf_matrices = vectorizer.fit_transform(corpus)
        similarity_matrix = cosine_similarity(tfidf_matrices[0:1], tfidf_matrices[1:2])
        score_percentage = round(float(similarity_matrix[0][0]) * 100, 2)
        print(json.dumps({"similarity_score": score_percentage}))
    except Exception as matrix_err:
        print(json.dumps({"error": f"Mathematical mapping fault: {str(matrix_err)}"}))
        sys.exit(1)

if __name__ == '__main__':
    main()