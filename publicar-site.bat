@echo off
chcp 65001 >nul
cd /d "C:\Users\Note HP\OneDrive\Documents\Meus Projetos\01-Portfolio\"
echo Publicando PORTFOLIO (jose-cabral)...
git config user.name "Jose Cabral"
git config user.email "jose.a.cabral@hotmail.com"
git pull --rebase origin main
git add .
git commit -m "atualiza site do portfolio" || echo "Nada para commitar (ja estava atualizado)"
git push origin main || echo "ERRO no push. Verifique se esta logado no GitHub (use Personal Access Token como senha)."
echo.
echo Pressione qualquer tecla para fechar.
pause >nul