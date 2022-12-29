const fs = require('fs');
const { PDFDocument, rgb, grayscale } = require('pdf-lib');

const statusCode = {
  success: 200,
  emptySuccess: 204,
  error: 500,
  methodNotSupported: 405,
  missingData: 422
};

const FORM_OPTIONS = [
  {
    id: 'Section1q1',
    label: 'Obesity',
  },
  {
    id: 'Section1q2',
    label: 'COPD',
  },
  {
    id: 'Section1q3',
    label: 'Diabetes',
  },
  {
    id: 'Section1q4',
    label: 'Pregnancy',
  },
  {
    id: 'Section1q5',
    label: 'Smoking',
  },
  {
    id: 'Section1q6',
    label: 'Difficulty Breathing',
  },
  {
    id: 'Section1q7',
    label: 'Poor nutrition',
  },
  {
    id: 'Section1q8',
    label: 'Certain medical treatments, such as steroids',
  },
  {
    id: 'Section1q9',
    label: 'Pre-op or Post-op radiation',
  },
  {
    id: 'Section1q10',
    label: 'Previous hernia repair or other abdominal surgery',
  },
  {
    id: 'Section1q11',
    label: 'Straining when lifting heavy objects',
  },
  {
    id: 'Section1q12',
    label: 'Straining during bowel movements or urination',
  },
  {
    id: 'Section1q13',
    label: 'A weakened immune system due to cancer, transplant surgery, or other conditions',
  },
]

exports.handler = async function (event, context, callback) {
  if (event.httpMethod !== "GET") {
    return {
      statusCode: statusCode.methodNotSupported,
      body: "Method Not Allowed"
    };
  }

  try {
    formData = JSON.parse(event.body);
  } catch (err) {
    formData = event.queryStringParameters;
  }

  const contents = fs.readFileSync(require.resolve('./Survey.pdf'));
  const loadedPdf = await PDFDocument.load(contents);
  const pdfDoc = await PDFDocument.create();
  const [loadedPdfFirstPage] = await pdfDoc.copyPages(loadedPdf, [0]);
  pdfDoc.addPage(loadedPdfFirstPage);

  const firstPage = pdfDoc.getPages()[0]
  const { height } = firstPage.getSize()
  const coordStartingPoint = [300, height - 800];

  const formOptions = FORM_OPTIONS.map((formOption, idx) => {
    //console.log(formData[formOption.id])
      return {
      id: formOption.id,
      coord: [coordStartingPoint[0], coordStartingPoint[1] - (idx * 100)],
      isChecked: formData[formOption.id] && formData[formOption.id].split(', ')[0].includes('checked'),
    }
  });

  formOptions.forEach(checkbox => 
    firstPage.drawRectangle({
      width: 45,
      height: 45,
      borderWidth: 5,
      borderColor: grayscale(0.5),
      color: checkbox.isChecked ? rgb(230/255, 89/255, 33/255) : rgb(255/255, 255/255, 255/255),
      x: checkbox.coord[0],
      y: checkbox.coord[1],
    }));

  const pdfBytes = await pdfDoc.save()

  callback(null, {
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Content-Type": "application/pdf"
    },
    isBase64Encoded: true,
    statusCode: 200,
    body: Buffer.from(pdfBytes).toString('base64'),
  });
};