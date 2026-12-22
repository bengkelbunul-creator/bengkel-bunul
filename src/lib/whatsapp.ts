import { ReservationFormData } from "./validations";
import { getSiteHost, getWhatsAppUrl } from "./site";

export const HERO_WHATSAPP_MESSAGE =
  "Halo Bengkel Mobil Bunul, saya ingin konsultasi mengenai servis kendaraan saya.";

export function formatWhatsAppMessage(data: ReservationFormData): string {
  const waktuText =
    data.waktu === "pagi"
      ? "Sesi Pagi (08:00 - 12:00 WIB)"
      : "Sesi Siang (12:00 - 16:00 WIB)";

  const platText =
    data.plat && data.plat.trim() ? data.plat.toUpperCase() : "Tidak diisi";

  return `🔧 *RESERVASI SERVIS: BENGKEL MOBIL BUNUL*

👤 *Nama:* ${data.nama}
📱 *Telepon / WA:* ${data.telepon}
🚗 *Kendaraan:* ${data.kendaraan}
🔢 *Plat Nomor:* ${platText}
🔩 *Layanan:* ${data.layanan}
📋 *Keluhan:* ${data.keluhan}
📅 *Rencana Datang:* ${data.tanggal}, ${waktuText}

_Mohon konfirmasi ketersediaan antrean teknisi. Dikirim melalui website resmi ${getSiteHost()}_`;
}

export function generateWhatsAppURL(data: ReservationFormData): string {
  const message = formatWhatsAppMessage(data);
  return getWhatsAppUrl(message);
}
