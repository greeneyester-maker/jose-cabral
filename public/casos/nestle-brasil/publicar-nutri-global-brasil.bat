@echo off
chcp 65001 >nul
cd /d "C:\Users\Note HP\OneDrive\Documents\jose-cabral\public\casos\nestle-brasil\"
echo Publicando CASE NESTLE -> nutri-global-brasil...
git config user.name "José Cabral"
git config user.email "jose.a.cabral@hotmail.com"
git init
git branch -M main
git remote add origin https://github.com/greeneyester-maker/nutri-global-brasil.git
git add .
git commit -m "Case Nutri Global Brasil: Torre de Controle DSP" || echo "Nada para commitar"
git push -u origin main || echo "ERRO no push. Verifique se o repo 'nutri-global-brasil' existe no GitHub e se esta logado (use Personal Access Token como senha)."
echo.
echo Pressione qualquer tecla para fechar.
pause >nul