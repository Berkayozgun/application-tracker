// Olası başvuru durumları
export type ApplicationStatus = 'applied' | 'interviewing' | 'offer' | 'rejected';

export interface JobApplication {
    id: string; // UUID veya benzersiz bir string
    company: string; // Şirket adı (Örn: Google)
    role: string; // Pozisyon (Örn: Frontend Developer)
    status: ApplicationStatus; // Başvuru durumu
    dateApplied: string; // ISO formatında tarih stringi
    link?: string; // İlan linki (opsiyonel)
    notes?: string; // Kişisel notlar (opsiyonel)
}
