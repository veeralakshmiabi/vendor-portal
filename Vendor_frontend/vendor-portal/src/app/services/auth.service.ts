import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  Envelope: {
    Header: any;
    Body: {
      ZFM_VENDOR_LOGIN_SVResponse: {
        EV_MESSAGE: string;
        EV_STATUS: string;
        _xmlns?: string;
        __prefix?: string;
      };
      __prefix?: string;
    };
    _xmlns?: string;
    __prefix?: string;
  };
}

export interface ProfileRequest {
  username: string;
}

export interface ProfileResponse {
  Envelope: {
    Header: any;
    Body: {
      ZFM_VENDOR_PROFILE_SVResponse: {
        ES_VENDOR_PROFILE: {
          LIFNR: string;
          NAME1: string;
          LAND1: string;
          ORT01: string;
          STRAS: string;
        };
        _xmlns?: string;
        __prefix?: string;
      };
      __prefix?: string;
    };
    _xmlns?: string;
    __prefix?: string;
  };
}

export interface RFQRequest {
  username: string;
}

export interface RFQResponse {
  Envelope: {
    Header: any;
    Body: {
      ZFM_VENDOR_RFQ_SVResponse: {
        EV_RFQ: {
          item: {
            LIFNR: string;
            EBELN: string;
            BSART: string;
            AEDAT: string;
            BEDAT: string;
            EKORG: string;
            MATNR: string;
            MENGE: string;
            MEINS: string;
            NETPR: string;
            LFDAT: string;
            WAERS: string;
          };
        };
        _xmlns?: string;
        __prefix?: string;
      };
      __prefix?: string;
    };
    _xmlns?: string;
    __prefix?: string;
  };
}

export interface PORequest {
  username: string;
}

export interface POResponse {
  Envelope: {
    Header: any;
    Body: {
      ZFM_VENDOR_PO_SVResponse: {
        EV_PO: {
          item: Array<{
            EBELN: string;
            LIFNR: string;
            EKORG: string;
            BEDAT: string;
            MATNR: string;
            TXZ01: string;
            MEINS: string;
            NETPR: string;
            WAERS: string;
            MENGE: string;
          }>;
        };
        _xmlns?: string;
        __prefix?: string;
      };
      __prefix?: string;
    };
    _xmlns?: string;
    __prefix?: string;
  };
}

export interface GRRequest {
  username: string;
}

export interface GRResponse {
  Envelope: {
    Header: any;
    Body: {
      ZFM_VENDOR_GR_SVResponse: {
        EV_GR: {
          item: Array<{
            MBLNR: string;
            MJAHR: string;
            BUDAT: string;
            BLDAT: string;
            BLART: string;
            USNAM: string;
            WERKS: string;
            LGORT: string;
            MATNR: string;
            LIFNR: string;
            MENGE: string;
            MEINS: string;
            BWART: string;
          }>;
        };
        _xmlns?: string;
        __prefix?: string;
      };
      __prefix?: string;
    };
    _xmlns?: string;
    __prefix?: string;
  };
}

export interface InvoiceRequest {
  username: string;
}

export interface InvoiceResponse {
  Envelope: {
    Header: any;
    Body: {
      ZFM_VENDOR_INVOICEDISP_SVResponse: {
        EV_INVOICEDISP: {
          item: Array<{
            BELNR: string;
            BLDAT: string;
            MATNR: string;
            WAERS: string;
          }>;
        };
        _xmlns?: string;
        __prefix?: string;
      };
      __prefix?: string;
    };
    _xmlns?: string;
    __prefix?: string;
  };
}

export interface PaymentAgingRequest {
  username: string;
}

export interface PaymentAgingResponse {
  Envelope: {
    Header: any;
    Body: {
      ZFM_VENDOR_PAYAGE_SVResponse: {
        EV_PAYAGE: {
          item: Array<{
            BELNR: string;
            BLDAT: string;
            WRBTR: string;
            DATS: string;
            AGING: string;
          }>;
        };
        _xmlns?: string;
        __prefix?: string;
      };
      __prefix?: string;
    };
    _xmlns?: string;
    __prefix?: string;
  };
}

export interface CreditDebitMemoRequest {
  username: string;
}

export interface CreditDebitMemoResponse {
  Envelope: {
    Header: any;
    Body: {
      ZFM_VENDOR_CDMEMO_SVResponse: {
        EV_CD: {
          item: Array<{
            BUDAT: string;
            BLDAT: string;
            WAERS: string;
            USNAM: string;
            BUKRS: string;
            SHKZG: string;
            WRBTR: string;
            BELNR: string;
            GJAHR: string;
            BUZEI: string;
            HKONT: string;
            BSCHL: string;
            LIFNR: string;
            AUGBL: string;
          }>;
        };
        _xmlns?: string;
        __prefix?: string;
      };
      __prefix?: string;
    };
    _xmlns?: string;
    __prefix?: string;
  };
}

export interface InvoiceFormRequest {
  username: string;
  invoiceNo: string;
}

export interface InvoiceFormResponse {
  Envelope: {
    Header: any;
    Body: {
      ZFM_VENDOR_INVOICEFORM_SVResponse: {
        P_PDF: string;
        _xmlns?: string;
        __prefix?: string;
      };
      __prefix?: string;
    };
    _xmlns?: string;
    __prefix?: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    const loginData: LoginRequest = {
      username,
      password
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<LoginResponse>(`${this.apiUrl}/vendorlogin`, loginData, { headers });
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  getVendorId(): string | null {
    return localStorage.getItem('vendorId');
  }

  logout(): void {
    localStorage.removeItem('vendorId');
    localStorage.removeItem('isLoggedIn');
  }

  setLoginData(vendorId: string): void {
    localStorage.setItem('vendorId', vendorId);
    localStorage.setItem('isLoggedIn', 'true');
  }

  getVendorProfile(username: string): Observable<ProfileResponse> {
    const profileData: ProfileRequest = {
      username
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<ProfileResponse>(`${this.apiUrl}/vendorprofile`, profileData, { headers });
  }

  getVendorRFQ(username: string): Observable<RFQResponse> {
    const rfqData: RFQRequest = {
      username
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<RFQResponse>(`${this.apiUrl}/vendorrfq`, rfqData, { headers });
  }

  getVendorPO(username: string): Observable<POResponse> {
    const poData: PORequest = {
      username
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<POResponse>(`${this.apiUrl}/vendorpo`, poData, { headers });
  }

  getVendorGR(username: string): Observable<GRResponse> {
    const grData: GRRequest = {
      username
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<GRResponse>(`${this.apiUrl}/vendorgr`, grData, { headers });
  }

  getVendorInvoice(username: string): Observable<InvoiceResponse> {
    const invoiceData: InvoiceRequest = {
      username
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<InvoiceResponse>(`${this.apiUrl}/vendorinvoice`, invoiceData, { headers });
  }

  getVendorPaymentAging(username: string): Observable<PaymentAgingResponse> {
    const paymentAgingData: PaymentAgingRequest = {
      username
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<PaymentAgingResponse>(`${this.apiUrl}/vendorpayage`, paymentAgingData, { headers });
  }

  getVendorCreditDebitMemo(username: string): Observable<CreditDebitMemoResponse> {
    const creditDebitMemoData: CreditDebitMemoRequest = {
      username
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<CreditDebitMemoResponse>(`${this.apiUrl}/vendorcd`, creditDebitMemoData, { headers });
  }

  getVendorInvoiceForm(username: string, invoiceNo: string): Observable<InvoiceFormResponse> {
    const invoiceFormData: InvoiceFormRequest = {
      username,
      invoiceNo
    };

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.post<InvoiceFormResponse>(`${this.apiUrl}/vendorinvoiceform`, invoiceFormData, { headers });
  }
}
