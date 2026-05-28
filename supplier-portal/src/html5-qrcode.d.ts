declare module 'html5-qrcode' {
  export enum Html5QrcodeSupportedFormats {
    QR_CODE,
    EAN_13,
    EAN_8,
    UPC_A,
    UPC_E,
    CODE_128,
  }

  export interface Html5QrcodeCameraScanConfig {
    fps?: number
    qrbox?: {
      width: number
      height: number
    }
  }

  export class Html5Qrcode {
    constructor(elementId: string, config?: { formatsToSupport?: Html5QrcodeSupportedFormats[] })

    start(
      cameraConfig: { facingMode: string },
      config: Html5QrcodeCameraScanConfig,
      onSuccess: (decodedText: string) => void,
      onError?: (errorMessage: string) => void,
    ): Promise<void>

    stop(): Promise<void>
    clear(): void
  }
}