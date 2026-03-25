import jsPDF from "jspdf"

function generateCertificate(name,course){

const doc=new jsPDF()

doc.text("Certificate of Completion",70,40)

doc.text(`Awarded to ${name}`,60,70)

doc.text(`For completing ${course}`,60,90)

doc.save("certificate.pdf")

}