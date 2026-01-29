# TP Gitleaks - Détection de secrets

Ce repository démontre l'utilisation de Gitleaks pour détecter les secrets dans le code.

## Installation

```bash
# macOS
brew install gitleaks

# Linux
VERSION=$(curl -s "https://api.github.com/repos/gitleaks/gitleaks/releases/latest" | grep '"tag_name"' | sed -E 's/.*"v([^"]+)".*/\1/')
curl -sSL https://github.com/gitleaks/gitleaks/releases/download/v${VERSION}/gitleaks_${VERSION}_linux_x64.tar.gz | tar -xz
sudo mv gitleaks /usr/local/bin/
```

## Commandes de base

```bash
# Scanner le repo
gitleaks detect --source . -v

# Scanner les fichiers staged (pre-commit)
gitleaks protect --staged -v

# Générer un rapport JSON
gitleaks detect --source . -f json -r report.json
```

## Structure du projet

- `config.example.js` - Exemple de configuration (sans vrais secrets)
- `.gitleaks.toml` - Configuration Gitleaks
- `.github/workflows/gitleaks.yml` - Workflow GitHub Actions
