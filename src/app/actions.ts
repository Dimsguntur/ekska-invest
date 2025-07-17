'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, { message: 'Nama harus memiliki setidaknya 2 karakter.' }),
  email: z.string().email({ message: 'Harap masukkan email yang valid.' }),
  message: z.string().min(10, { message: 'Pesan harus memiliki setidaknya 10 karakter.' }),
});

export type ContactFormState = {
    message: string;
    errors?: {
        name?: string[];
        email?: string[];
        message?: string[];
    };
    success: boolean;
}


export async function submitContactForm(prevState: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Harap perbaiki kesalahan di bawah ini.',
      success: false,
    };
  }
  
  const { name, email, message } = validatedFields.data;

  // =========================================================================================
  // INTEGRASI GOOGLE SHEETS
  //
  // Ganti URL di bawah ini dengan URL Web App dari Google Apps Script Anda.
  // Untuk membuatnya:
  // 1. Buka Google Sheet Anda.
  // 2. Klik "Ekstensi" > "Apps Script".
  // 3. Salin dan tempel kode dari komentar di bawah ini ke editor skrip.
  // 4. Klik "Deploy" > "New deployment".
  // 5. Pilih jenis "Web app", konfigurasikan akses ke "Anyone", lalu klik "Deploy".
  // 6. Salin URL Web App yang diberikan dan tempel di sini.
  //
  // --- Kode Google Apps Script ---
  // function doPost(e) {
  //   try {
  //     var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  //     var data = JSON.parse(e.postData.contents);
  //     var timestamp = new Date();
  //     sheet.appendRow([timestamp, data.name, data.email, data.message]);
  //     return ContentService.createTextOutput(JSON.stringify({ "result": "success" })).setMimeType(ContentService.MimeType.JSON);
  //   } catch (error) {
  //     return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() })).setMimeType(ContentService.MimeType.JSON);
  //   }
  // }
  // =========================================================================================
  const GOOGLE_SCRIPT_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycby0WlV7Kx1-rC3OczHk5tHDBxO6CqL8rF3VjA_P-B2_lJq0wE3vC4eX5Y6oF7iN8z9T/exec'; // GANTI DENGAN URL ANDA

  try {
     await fetch(GOOGLE_SCRIPT_WEB_APP_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
        mode: 'no-cors', // Diperlukan karena respons dari Google Script mungkin tidak memiliki header CORS yang sesuai
    });

    console.log('Form submission successful and sent to Google Sheets:');
    console.log(validatedFields.data);

    return {
        message: 'Terima kasih atas pesan Anda! Kami akan segera menghubungi Anda.',
        success: true,
    };

  } catch (error) {
      console.error('Error sending data to Google Sheets:', error);
      return {
          message: 'Terjadi kesalahan saat mengirim pesan. Silakan coba lagi nanti.',
          success: false,
      };
  }
}
