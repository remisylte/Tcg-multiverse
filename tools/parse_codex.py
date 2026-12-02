import pdfplumber, re, json, sys
PDF="/mnt/user-data/uploads/Códice_Maestro_Crossverse.lab_-_22_Universos__459_Personajes___Sorteo_de_Escenario_y_Motor_Emergente__1_.pdf"
rows=[]; 
with pdfplumber.open(PDF) as pdf:
    for pi,page in enumerate(pdf.pages, start=1):
        text=page.extract_text() or ""
        for t in page.extract_tables():
            for r in t:
                if r and len(r)==4 and r[0] and r[0].strip().isdigit():
                    rows.append({"page":pi,"n":int(r[0]),"name":" ".join(r[1].split()),
                                 "good":" ".join(r[2].split()),"req":" ".join(r[3].split())})
json.dump(rows,open("raw_rows.json","w"),ensure_ascii=False,indent=1)
print(len(rows))
