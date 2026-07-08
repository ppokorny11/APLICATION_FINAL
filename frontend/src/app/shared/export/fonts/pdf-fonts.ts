import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from './vfs_fonts';

(pdfMake as any).addVirtualFileSystem(pdfFonts);

(pdfMake as any).fonts = {

    Carlito: {

        normal: 'Carlito-Regular.ttf',

        bold: 'Carlito-Bold.ttf',

        italics: 'Carlito-Italic.ttf',

        bolditalics: 'Carlito-BoldItalic.ttf'

    }

};

export default pdfMake;