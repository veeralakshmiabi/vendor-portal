const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const request = require("request");
const X2JS = require("x2js");

const app = express();
const PORT = 8000;

app.use(cors());
app.use(bodyParser.json());

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});

// VENDOR Login Route
app.post("/vendorlogin", (req, res) => {
    const { username, password } = req.body;
 
    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_VENDOR_LOGIN_SV>
         <IV_VENDOR_NO>${username}</IV_VENDOR_NO>
         <IV_PASSWORD>${password}</IV_PASSWORD>
      </urn:ZFM_VENDOR_LOGIN_SV>
   </soapenv:Body>
</soapenv:Envelope> 
    `;
 
    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_vendor_login_sv2?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };
 
    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }
 
        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});


// VENDOR profile route
app.post("/vendorprofile", (req, res) => {
    const { username } = req.body;

    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_VENDOR_PROFILE_SV>
         <IV_VENDORNO>${username}</IV_VENDORNO>
      </urn:ZFM_VENDOR_PROFILE_SV>
   </soapenv:Body>
</soapenv:Envelope>

         `;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_vendor_profile_sv?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

// VENDOR REQUEST FOR QUOTATION
app.post("/vendorrfq", (req, res) => {
    const { username } = req.body;

    const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_VENDOR_RFQ_SV>
         <IV_LIFNR>${username}</IV_LIFNR>
      </urn:ZFM_VENDOR_RFQ_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;


    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_vendor_rfq_sv?sap-client=100',
        headers: {
            'Content-Type': 'text/xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});


//VENDOR PURCHASE ORDER
app.post("/vendorpo", (req, res) => {
    const { username } = req.body;

   const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_VENDOR_PO_SV>
         <IV_LIFNR>${username}</IV_LIFNR>
      </urn:ZFM_VENDOR_PO_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_vendor_po_sv?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

//VENDOR GOODS RECEIPT
app.post("/vendorgr", (req, res) => {
    const { username } = req.body;

   const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_VENDOR_GR_SV>
         <IV_LIFNR>${username}</IV_LIFNR>
      </urn:ZFM_VENDOR_GR_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_vendor_gr_sv?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});


//VENDOR invoice DISPLAY

app.post("/vendorinvoice", (req, res) => {
    const { username } = req.body;

  const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_VENDOR_INVOICEDISP_SV>
         <IV_LIFNR>${username}</IV_LIFNR>
      </urn:ZFM_VENDOR_INVOICEDISP_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_vendor_invoicedisp_sv1?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});


// VENDOR INVOICE FORM

app.post("/vendorinvoiceform", (req, res) => {
    // Correctly extract both username AND invoiceNo
    const { username, invoiceNo } = req.body; // <--- THIS IS THE CRITICAL FIX

    // Add console.logs for debugging:
    console.log(`[custinvoiceform] Received request for PDF: Username - ${username}, InvoiceNo - ${invoiceNo}`);

    const soapBody = `
        <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                          xmlns:urn="urn:sap-com:document:sap:rfc:functions">
           <soapenv:Header/>
           <soapenv:Body>
              <urn:ZFM_VENDOR_INVOICEFORM_SV>
                 <IV_LIFNR>${username}</IV_LIFNR> 
                 <IV_DOC>${invoiceNo}</IV_DOC>
              </urn:ZFM_VENDOR_INVOICEFORM_SV>
           </soapenv:Body>
        </soapenv:Envelope>
    `;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_vendor_invoiceform_sv?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("[custinvoiceform] Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        console.log("[custinvoiceform] Raw SAP SOAP Response Body:", body); // Log for inspection

        try {
            const x2js = new X2JS();
            const jsonResponse = x2js.xml2js(body);
            console.log("[custinvoiceform] Parsed JSON Response:", JSON.stringify(jsonResponse, null, 2)); // Log for inspection
            res.send(jsonResponse);
        } catch (parseError) {
            console.error("[custinvoiceform] XML parsing error:", parseError);
            console.error("[custinvoiceform] Original body that failed parsing:", body);
            res.status(500).send({ error: "Failed to parse SOAP response." });
        }
    });
});

// vendor PAYMENT AND AGING
app.post("/vendorpayage", (req, res) => {
    const { username } = req.body;

  const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_VENDOR_PAYAGE_SV>
         <IV_LIFNR>${username}</IV_LIFNR>
      </urn:ZFM_VENDOR_PAYAGE_SV>
   </soapenv:Body>
</soapenv:Envelope> 
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_vendor_payage_sv?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});



// VENDOR CREDIT&DEBIT MEMO

app.post("/vendorcd", (req, res) => {
    const { username } = req.body;

   const soapBody = `
<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/"
                  xmlns:urn="urn:sap-com:document:sap:rfc:functions">
   <soapenv:Header/>
   <soapenv:Body>
      <urn:ZFM_VENDOR_CDMEMO_SV>
        <IV_LIFNR>${username}</IV_LIFNR>
      </urn:ZFM_VENDOR_CDMEMO_SV>
   </soapenv:Body>
</soapenv:Envelope>
`;

    const options = {
        method: 'POST',
        url: 'http://AZKTLDS5CP.kcloud.com:8000/sap/bc/srt/scs/sap/zws_vendor_cdmemo_sv?sap-client=100',
        headers: {
            'Content-Type': 'text/xml/soap+xml;charset=UTF-8',
            'Authorization': 'Basic SzkwMTUwMzpQcmFkZWlzaDI5',
            'Cookie': 'sap-usercontext=sap-client=100'
        },
        body: soapBody
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Request error:", error);
            return res.status(500).send({ error: "Request failed" });
        }

        const x2js = new X2JS();
        const jsonResponse = x2js.xml2js(body);
        res.send(jsonResponse);
    });
});

app.listen(PORT, () => {
    console.log(`Customer Login Server running on http://localhost:${PORT}`);
});
