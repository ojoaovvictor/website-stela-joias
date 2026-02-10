import urllib.request
import time
import os

# Criar pasta se não existir
os.makedirs('public/images/products', exist_ok=True)

images = {
    'SJ-ANL-005': 'i5KCV1ruWDA',
    'SJ-COL-001': '8K7fqGZ8iew',
    'SJ-COL-006': 'XScO9eVrQ-o',
    'SJ-BRI-001': '9uRta3OGvDo',
    'SJ-BRI-002': '7up01bDHPNw',
    'SJ-BRI-005': 'XXdAY9OiIs8',
    'SJ-BRI-006': 'uESNpqs3Fb4',
    'SJ-PUL-001': 'MWyfUqrDP-0',
    'SJ-PUL-006': '0fTNIVKY__g',
    'SJ-REL-002': 'xLeuGmzhyfU',
    'SJ-REL-003': '_YgW72yKx44',
    'SJ-REL-007': 'oJREShb09cw'
}

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
    'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
    'Referer': 'https://unsplash.com/',
}

success_count = 0
fail_count = 0

for code, photo_id in images.items():
    # Tentar diferentes formatos de URL
    urls_to_try = [
        f'https://images.unsplash.com/photo-{photo_id}?w=900&h=1200&fit=crop&q=80',
        f'https://source.unsplash.com/{photo_id}/900x1200',
        f'https://images.unsplash.com/{photo_id}?w=900&h=1200&fit=crop&q=80',
    ]
    
    output_path = f'public/images/products/{code}.jpg'
    downloaded = False
    
    for url in urls_to_try:
        try:
            print(f'Tentando baixar {code} ({photo_id})...')
            
            req = urllib.request.Request(url, headers=headers)
            
            with urllib.request.urlopen(req, timeout=30) as response:
                if response.status == 200:
                    image_data = response.read()
                    
                    # Salvar imagem
                    with open(output_path, 'wb') as f:
                        f.write(image_data)
                    
                    print(f'✓ {code} baixado com sucesso! ({len(image_data)} bytes)')
                    success_count += 1
                    downloaded = True
                    break
                else:
                    print(f'  Status {response.status} - tentando próxima URL...')
                    
        except Exception as e:
            print(f'  Erro: {str(e)} - tentando próxima URL...')
            continue
    
    if not downloaded:
        print(f'✗ Falha ao baixar {code}')
        fail_count += 1
    
    # Aguardar entre downloads para evitar rate limiting
    time.sleep(2)

print(f'\n{"="*50}')
print(f'Download concluído!')
print(f'Sucesso: {success_count}/{len(images)}')
print(f'Falhas: {fail_count}/{len(images)}')
print(f'{"="*50}')
