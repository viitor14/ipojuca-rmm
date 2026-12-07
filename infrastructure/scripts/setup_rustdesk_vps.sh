#!/usr/bin/env bash
# =============================================================================
# PULSO RMM IPOJUCA — SETUP DO SERVIDOR RUSTDESK SELF-HOSTED NA VPS (Ciclo #71)
# Uso: bash infrastructure/scripts/setup_rustdesk_vps.sh [HOST_OU_IP_PUBLICO]
# Exemplo: bash infrastructure/scripts/setup_rustdesk_vps.sh 31.97.86.253
# =============================================================================
set -eu

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_DIR="$(cd "${SCRIPT_DIR}/../.." && pwd)"
RUSTDESK_DIR="${REPO_DIR}/infrastructure/rustdesk"
HOST_ARG="${1:-${RUSTDESK_RELAY_HOST:-31.97.86.253}}"
DRY_RUN="${DRY_RUN:-0}"

echo "[1/4] Diretorio RustDesk: ${RUSTDESK_DIR}"
echo "[1/4] Host/IP Relay:      ${HOST_ARG}"

if [ "${DRY_RUN}" = "1" ]; then
  echo "[dry-run] Subiria hbbs/hbbr com RUSTDESK_RELAY_HOST=${HOST_ARG} e chave obrigatoria (-k _)"
  echo "[dry-run] Exibiria chave publica em ${RUSTDESK_DIR}/data/id_ed25519.pub"
  exit 0
fi

if ! command -v docker >/dev/null 2>&1; then
  echo "ERRO: docker nao encontrado no PATH." >&2
  exit 1
fi

mkdir -p "${RUSTDESK_DIR}/data"
chmod 700 "${RUSTDESK_DIR}/data"

echo "[2/4] Subindo containers hbbs e hbbr (com -k _ obrigatorio)..."
RUSTDESK_RELAY_HOST="${HOST_ARG}" docker compose -f "${RUSTDESK_DIR}/docker-compose.rustdesk.yml" up -d

echo "[3/4] Aguardando geracao do par de chaves Ed25519..."
PUB_FILE="${RUSTDESK_DIR}/data/id_ed25519.pub"
for _ in $(seq 1 30); do
  if [ -s "${PUB_FILE}" ]; then
    break
  fi
  sleep 1
done

if [ ! -s "${PUB_FILE}" ]; then
  echo "ERRO: arquivo ${PUB_FILE} nao foi gerado a tempo. Verifique 'docker logs ipojuca-rmm-rustdesk-hbbs'." >&2
  exit 1
fi

PUB_KEY="$(tr -d '\r\n' < "${PUB_FILE}")"

echo ""
echo "============================================================================="
echo "[4/4] RUSTDESK SELF-HOSTED PRONTO!"
echo "============================================================================="
echo "Servidor ID / Relay:  ${HOST_ARG}"
echo "Chave Publica (Key):  ${PUB_KEY}"
echo ""
echo "Proximos passos:"
echo "  1. Libere as portas no firewall da VPS (se UFW ativo):"
echo "       ufw allow 21115:21117/tcp && ufw allow 21116/udp"
echo "  2. No painel Pulso RMM, abra Configuracoes -> Acesso Remoto e cole:"
echo "       - Servidor ID / Relay: ${HOST_ARG}"
echo "       - Chave Publica:       ${PUB_KEY}"
echo "  3. Salve e ative o acesso remoto. Os agentes Windows v2.9.0+ se configuram sozinhos!"
echo "============================================================================="
