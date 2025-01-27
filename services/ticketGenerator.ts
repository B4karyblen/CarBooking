import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Buffer } from 'buffer';
import { formatWithOptions } from 'date-fns/fp';
import { fr } from 'date-fns/locale';

interface Passenger {
  name: string;
  phone: string;
}

interface TripDetails {
  departureCity: string;
  arrivalCity: string;
  departureTime: string;
  arrivalTime: string;
  date: string;
  busType: string;
  companyName: string;
}

interface TicketData {
  id: string;
  trip: TripDetails;
  seats: string[];
  passengers: Passenger[];
  totalPrice: number;
  qrCode: string; // Base64 string of QR code
}

const generateHTML = (data: TicketData) => {
  const formatDate = formatWithOptions({ locale: fr }, 'EEEE d MMMM yyyy');
  const formattedDate = formatDate(new Date(data.trip.date));
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Billet de Bus - ${data.id}</title>
      <style>
        body {
          font-family: 'Helvetica', sans-serif;
          margin: 0;
          padding: 20px;
          color: #333;
        }
        .ticket {
          max-width: 800px;
          margin: 0 auto;
          border: 2px solid #1a73e8;
          border-radius: 12px;
          overflow: hidden;
        }
        .header {
          background-color: #1a73e8;
          color: white;
          padding: 20px;
          text-align: center;
        }
        .company {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 10px;
        }
        .booking-id {
          font-size: 16px;
          opacity: 0.9;
        }
        .content {
          padding: 20px;
        }
        .trip-info {
          display: flex;
          justify-content: space-between;
          margin-bottom: 30px;
          position: relative;
        }
        .city {
          text-align: center;
          flex: 1;
        }
        .city-name {
          font-size: 20px;
          font-weight: bold;
          margin-bottom: 5px;
        }
        .time {
          font-size: 16px;
          color: #666;
        }
        .divider {
          position: absolute;
          top: 50%;
          left: 20%;
          right: 20%;
          height: 2px;
          background-color: #e0e0e0;
          z-index: -1;
        }
        .details {
          background-color: #f5f5f5;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .detail-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 10px;
        }
        .detail-label {
          color: #666;
        }
        .seats {
          margin-bottom: 20px;
        }
        .seat-chip {
          display: inline-block;
          background-color: #e3f2fd;
          color: #1a73e8;
          padding: 5px 15px;
          border-radius: 15px;
          margin-right: 10px;
          margin-bottom: 10px;
        }
        .passengers {
          margin-bottom: 30px;
        }
        .passenger {
          background-color: #f5f5f5;
          padding: 15px;
          border-radius: 8px;
          margin-bottom: 10px;
        }
        .price {
          text-align: right;
          font-size: 24px;
          font-weight: bold;
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #e0e0e0;
        }
        .qr-code {
          text-align: center;
          margin-top: 30px;
        }
        .qr-code img {
          width: 150px;
          height: 150px;
        }
      </style>
    </head>
    <body>
      <div class="ticket">
        <div class="header">
          <div class="company">${data.trip.companyName}</div>
          <div class="booking-id">Référence: ${data.id}</div>
        </div>
        
        <div class="content">
          <div class="trip-info">
            <div class="city">
              <div class="city-name">${data.trip.departureCity}</div>
              <div class="time">${data.trip.departureTime}</div>
            </div>
            <div class="divider"></div>
            <div class="city">
              <div class="city-name">${data.trip.arrivalCity}</div>
              <div class="time">${data.trip.arrivalTime}</div>
            </div>
          </div>

          <div class="details">
            <div class="detail-row">
              <span class="detail-label">Date</span>
              <span>${formatDate(new Date(data.trip.date))}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Type de bus</span>
              <span>${data.trip.busType}</span>
            </div>
          </div>

          <div class="seats">
            <h3>Sièges</h3>
            ${data.seats.map(seat => `
              <span class="seat-chip">${seat}</span>
            `).join('')}
          </div>

          <div class="passengers">
            <h3>Passagers</h3>
            ${data.passengers.map(passenger => `
              <div class="passenger">
                <div style="font-weight: bold">${passenger.name}</div>
                <div style="color: #666">${passenger.phone}</div>
              </div>
            `).join('')}
          </div>

          <div class="price">
            Total: ${data.totalPrice.toLocaleString()} CFA
          </div>

          <div class="qr-code">
            <img src="data:image/png;base64,${data.qrCode}" alt="QR Code" />
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
};

export const generateTicketPDF = async (data: TicketData): Promise<string> => {
  try {
    // Generate HTML content
    const htmlContent = generateHTML(data);
    
    // Create a temporary HTML file
    const tempHtmlPath = `${FileSystem.cacheDirectory}ticket.html`;
    await FileSystem.writeAsStringAsync(tempHtmlPath, htmlContent);
    
    // Convert HTML to PDF using API (you'll need to implement this part)
    const pdfResponse = await fetch('YOUR_HTML_TO_PDF_API', {
      method: 'POST',
      headers: {
        'Content-Type': 'text/html',
      },
      body: htmlContent,
    });
    
    const pdfBuffer = await pdfResponse.arrayBuffer();
    const pdfBase64 = Buffer.from(pdfBuffer).toString('base64');
    
    // Save PDF to file
    const pdfPath = `${FileSystem.cacheDirectory}ticket_${data.id}.pdf`;
    await FileSystem.writeAsStringAsync(pdfPath, pdfBase64, {
      encoding: FileSystem.EncodingType.Base64,
    });
    
    return pdfPath;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

export const shareTicket = async (pdfPath: string) => {
  try {
    if (!(await Sharing.isAvailableAsync())) {
      throw new Error('Sharing is not available on this platform');
    }
    
    await Sharing.shareAsync(pdfPath, {
      mimeType: 'application/pdf',
      dialogTitle: 'Partager votre billet',
    });
  } catch (error) {
    console.error('Error sharing ticket:', error);
    throw error;
  }
};
