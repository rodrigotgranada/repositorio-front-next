import type { CropPresetMode } from "@/shared/utils/image-editor";

export const IMAGE_EDITOR_CONSTANTS = {
  title: "Ajustar Imagem & Recorte",
  previewAlt: "Pre-visualizacao da imagem em edicao",
  helperText:
    "Escolha o formato de corte ou remova o fundo antes de enviar para o Storage.",
  bgRemovedBadge: "Fundo removido",
  rotateButton: "Girar 90°",
  removeBgButton: "Retirar Fundo",
  removingBgLabel: "Removendo fundo...",
  restoreOriginalButton: "Restaurar Original",
  cancelButton: "Cancelar",
  confirmButton: "Aplicar e Enviar",
  exportingLabel: "Processando...",
  bgRemovalError:
    "Nao foi possivel remover o fundo automaticamente neste navegador. Tente outra imagem.",
  exportError: "Nao foi possivel gerar a imagem recortada.",
  presets: [
    { mode: "full", label: "Imagem Total" },
    { mode: "circle", label: "Redondo" },
    { mode: "square", label: "Quadrado 1:1" },
    { mode: "rect-4-3", label: "Retangular 4:3" },
    { mode: "rect-16-9", label: "Retangular 16:9" },
    { mode: "free", label: "Corte Livre" },
  ] satisfies Array<{ mode: CropPresetMode; label: string }>,
} as const;
