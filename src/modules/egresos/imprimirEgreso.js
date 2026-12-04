const generarEgresoHTML = (data) => {
  const {
    numero_recibo,
    fecha,
    nombre_gasto,
    beneficiario,
    concepto,
    monto,
    observaciones,
    estado,
  } = data;

  // EVITAR INYECCIÓN DE HTML
  const escapeHTML = (value) => {
    return String(value ?? '-').replace(
      /[&<>"']/g,
      (char) =>
        ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;',
        })[char],
    );
  };

  // FORMATEAR MONTO
  const formatoNumero = (valor) => {
    const numero = Number(valor);

    if (
      valor === null ||
      valor === undefined ||
      String(valor).trim() === '' ||
      !Number.isFinite(numero)
    ) {
      return '-';
    }

    return numero.toFixed(2);
  };

  // FORMATEAR NÚMERO DE RECIBO
  const formatoRecibo = String(numero_recibo ?? 0).padStart(6, '0');

  const estadoTexto = estado === true ? 'HABILITADO' : 'DESHABILITADO';

  const estadoClase = estado === true ? 'habilitado' : 'deshabilitado';

  const logoURL = new URL('/logo.png', window.location.origin).href;

  return `
    <!DOCTYPE html>
    <html lang="es">
      <head>
        <meta charset="UTF-8" />

        <title>
          Egreso Nº ${escapeHTML(formatoRecibo)}
        </title>

        <style>
          * {
            box-sizing: border-box;
          }

          html,
          body {
            margin: 0;
            padding: 0;
            font-family: Arial, Helvetica, sans-serif;
            background: #f1f5f9;
            color: #111827;
          }

          body {
            padding: 24px;
          }

          .recibo {
            width: 140mm;
            min-height: 216mm;
            margin: 0 auto;
            padding: 16mm 12mm 10mm;
            background: #ffffff;
            border: 1px solid #d1d5db;
          }

          /* ENCABEZADO */

          .header {
            display: grid;
            grid-template-columns: 48px 1fr 95px;
            gap: 12px;
            align-items: start;
          }

          .logo {
            width: 44px;
            height: 44px;
            object-fit: contain;
          }

          .empresa h1,
          .empresa h2 {
            margin: 0;
            font-size: 14px;
            line-height: 1.3;
            font-weight: 700;
          }

          .empresa p {
            margin: 6px 0 0;
            font-size: 10px;
            font-weight: 600;
            color: #64748b;
          }

          .recibo-info {
            text-align: right;
          }

          .recibo-info .label {
            font-size: 10px;
            color: #64748b;
            font-weight: 700;
          }

          .recibo-info .numero {
            margin-top: 5px;
            font-size: 15px;
            font-weight: 700;
          }

          .divider {
            margin: 18px 0;
            border: 0;
            border-top: 1px solid #d1d5db;
          }

          /* INFORMACIÓN DEL EGRESO */

          .section {
            margin-bottom: 22px;
          }

          .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 15px;
          }

          .section-title {
            margin-bottom: 12px;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.3px;
          }

          .section-header .section-title {
            margin-bottom: 0;
          }

          .row {
            display: grid;
            grid-template-columns: 110px 1fr;
            gap: 10px;
            margin-bottom: 13px;
            font-size: 11px;
          }

          .row .label {
            color: #64748b;
          }

          .row .value {
            font-weight: 600;
            overflow-wrap: anywhere;
          }

          /* ESTADO */

          .estado {
            display: inline-block;
            padding: 5px 9px;
            border-radius: 5px;
            font-size: 9px;
            font-weight: 700;
          }

          .habilitado {
            background: #ecfdf5;
            color: #047857;
            border: 1px solid #a7f3d0;
          }

          .deshabilitado {
            background: #fff1f2;
            color: #be123c;
            border: 1px solid #fecdd3;
          }

          /* DETALLE DEL EGRESO */

          .table {
            width: 100%;
            border-collapse: collapse;
            font-size: 11px;
          }

          .table thead {
            background: #f8fafc;
          }

          .table th {
            padding: 10px;
            text-align: left;
            font-size: 10px;
            color: #64748b;
            border-bottom: 1px solid #e5e7eb;
          }

          .table td {
            padding: 14px 10px;
            border-bottom: 1px solid #e5e7eb;
            overflow-wrap: anywhere;
          }

          .table th:last-child,
          .table td:last-child {
            width: 100px;
            text-align: right;
            white-space: nowrap;
          }

          /* OBSERVACIONES */

          .observaciones {
            min-height: 65px;
            padding: 12px;
            border: 1px solid #e2e8f0;
            border-radius: 5px;
            background: #f8fafc;
            font-size: 11px;
            line-height: 1.6;
            white-space: pre-wrap;
            overflow-wrap: anywhere;
          }

          /* TOTAL */

          .total-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 25px;
            padding-top: 15px;
            border-top: 1px solid #111827;
            break-inside: avoid;
          }

          .total-label {
            font-size: 12px;
            font-weight: 700;
          }

          .total {
            font-size: 22px;
            font-weight: 700;
          }

          /* FIRMAS */

          .footer {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 35px;
            margin-top: 75px;
            break-inside: avoid;
          }

          .firma {
            text-align: center;
            font-size: 10px;
            color: #64748b;
          }

          .firma-line {
            margin-bottom: 8px;
            border-top: 1px solid #64748b;
          }

          .footer-info {
            margin-top: 35px;
            text-align: center;
            font-size: 9px;
            color: #94a3b8;
          }

          /* BOTÓN IMPRIMIR */

          .acciones {
            width: 140mm;
            display: flex;
            justify-content: flex-end;
            margin: 0 auto 15px;
          }

          .print-button {
            padding: 10px 18px;
            border: none;
            border-radius: 8px;
            background: #047857;
            color: #ffffff;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
          }

          .print-button:hover {
            background: #065f46;
          }

          /* CONFIGURACIÓN DE IMPRESIÓN */

          @page {
            size: 140mm 216mm;
            margin: 0;
          }

          @media print {
            html,
            body {
              width: 140mm;
              margin: 0;
              padding: 0;
              background: #ffffff;
            }

            body {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }

            .no-print {
              display: none !important;
            }

            .recibo {
              width: 140mm;
              min-height: 216mm;
              margin: 0;
              border: none;
            }
          }
        </style>
      </head>

      <body>

        <div class="acciones no-print">
          <button
            type="button"
            class="print-button"
            onclick="window.print()"
          >
            Imprimir egreso
          </button>
        </div>

        <main class="recibo">

          <!-- ENCABEZADO -->

          <div class="header">

            <img
              src="${escapeHTML(logoURL)}"
              alt="Logo"
              class="logo"
              onerror="this.style.visibility='hidden'"
            />

            <div class="empresa">
              <h1>COMITÉ DE AGUA POTABLE</h1>
              <h2>HUAYLLANI OESTE</h2>

              <p>COMPROBANTE DE EGRESO</p>
            </div>

            <div class="recibo-info">
              <div class="label">RECIBO</div>

              <div class="numero">
                Nº ${escapeHTML(formatoRecibo)}
              </div>
            </div>

          </div>

          <hr class="divider" />

          <!-- DATOS DEL EGRESO -->

          <section class="section">

            <div class="section-header">

              <div class="section-title">
                DATOS DEL EGRESO
              </div>

              <span class="estado ${estadoClase}">
                ${estadoTexto}
              </span>

            </div>

            <div class="row">
              <div class="label">Fecha</div>
              <div class="value">
                ${escapeHTML(fecha)}
              </div>
            </div>

            <div class="row">
              <div class="label">Beneficiario</div>
              <div class="value">
                ${escapeHTML(beneficiario)}
              </div>
            </div>

            <div class="row">
              <div class="label">Tipo de gasto</div>
              <div class="value">
                ${escapeHTML(nombre_gasto)}
              </div>
            </div>

          </section>

          <hr class="divider" />

          <!-- DETALLE DEL EGRESO -->

          <section class="section">

            <div class="section-title">
              DETALLE DEL EGRESO
            </div>

            <table class="table">

              <thead>
                <tr>
                  <th>Concepto</th>
                  <th>Importe</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>${escapeHTML(concepto)}</td>
                  <td>${formatoNumero(monto)} Bs</td>
                </tr>
              </tbody>

            </table>

          </section>

          <!-- OBSERVACIONES -->

          <section class="section">

            <div class="section-title">
              OBSERVACIONES
            </div>

            <div class="observaciones">${escapeHTML(
              observaciones?.trim() || 'Sin observaciones',
            )}</div>

          </section>

          <!-- TOTAL -->

          <div class="total-container">

            <div class="total-label">
              TOTAL EGRESO
            </div>

            <div class="total">
              ${formatoNumero(monto)} Bs
            </div>

          </div>

          <!-- FIRMAS -->

          <footer class="footer">

            <div class="firma">
              <div class="firma-line"></div>
              Firma del beneficiario
            </div>

            <div class="firma">
              <div class="firma-line"></div>
              Firma y sello
            </div>

          </footer>

          <div class="footer-info">
            Comprobante de egreso · Nº ${escapeHTML(formatoRecibo)}
          </div>

        </main>

      </body>
    </html>
  `;
};

export const imprimirEgreso = (data) => {
  if (!data) {
    throw new Error('No se proporcionaron datos del egreso');
  }

  const html = generarEgresoHTML(data);

  const ventana = window.open('', '_blank', 'width=850,height=900');

  if (!ventana) {
    throw new Error('El navegador bloqueó la ventana emergente');
  }

  ventana.opener = null;

  ventana.document.open();
  ventana.document.write(html);
  ventana.document.close();
};
