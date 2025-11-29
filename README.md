# PDF عربي - Arabic PDF Platform 🌟

A specialized platform focused entirely on Arabic PDF processing with accurate conversion, OCR, fixing broken Arabic text, and advanced tools designed for Arabic users.

## Features

### Core Tools (v1.0)
1. **Arabic PDF → Word Converter** - Fully preserves Arabic text order and right-to-left direction
2. **Arabic OCR** - Extract Arabic text with high accuracy from images & scanned PDFs
3. **Fix Broken Arabic Text** - Repairs reversed characters, missing ligatures, disconnected letters
4. **Compress PDF** - Efficient size reduction without breaking Arabic fonts
5. **Merge PDFs** - Combine multiple PDF files into one
6. **Split PDF** - Divide PDF files into separate pages
7. **Convert Images → Searchable PDF** - OCR + proper Arabic layout

### Advanced Features (v2.0 Roadmap)
- Arabic Table Extraction
- PDF → PowerPoint
- Arabic Spell Checker
- Remove Background From Scanned Documents
- Form Recognizer (Invoices, certificates, etc.)

## Tech Stack

### Frontend
- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** components
- **Lucide React** for icons
- **React Dropzone** for file uploads

### Backend (Future)
- **FastAPI + Python** for processing
- **Tesseract OCR** with Arabic language pack
- **PyMuPDF** for PDF manipulation
- **arabic_reshaper** + **bidi.algorithm** for RTL fixes

### Infrastructure
- **Supabase** for database and authentication
- **Stripe** for payments (with regional payment methods)

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/arabic-pdf-platform.git
cd arabic-pdf-platform
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # User dashboard
│   ├── login/            # Authentication pages
│   ├── pricing/          # Pricing plans
│   ├── signup/
│   ├── tools/            # Individual tool pages
│   │   ├── pdf-to-word/
│   │   ├── ocr/
│   │   └── ...
│   ├── layout.tsx        # Root layout with RTL support
│   └── page.tsx          # Homepage
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── layout/           # Header, Footer
│   └── FileUpload.tsx    # Drag & drop file upload
└── lib/
    └── utils.ts          # Utility functions
```

## Key Features

### Arabic RTL Support
- Proper right-to-left text direction
- Arabic font optimization
- Cultural-appropriate UI patterns
- Arabic number and date formatting

### File Processing
- Drag & drop file upload
- Progress tracking
- Real-time status updates
- Secure file handling

### User Experience
- Clean, minimal interface
- Mobile-responsive design
- Fast processing times
- Multiple download formats

## Pricing Strategy

### Free Tier
- 3 files/day
- Max 5 MB
- Watermark
- Slower processing

### Pro Plan ($7/month)
- Unlimited files
- 25 MB max
- No watermark
- Fast processing
- Priority support

### Pro Plus ($15/month)
- 100 MB files
- Priority queue
- Advanced features
- API access
- Custom integrations

### Pay As You Go
- $2 for 10 credits
- No monthly commitment
- Perfect for occasional use

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Style
- TypeScript strict mode
- ESLint configuration
- Prettier formatting
- Conventional commits

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Roadmap

### Phase 1 (Current)
- ✅ Core UI/UX implementation
- ✅ File upload system
- ✅ User authentication flow
- ⏳ Backend API development

### Phase 2
- PDF processing pipeline
- OCR implementation
- Payment integration
- User dashboard enhancement

### Phase 3
- Advanced features
- Mobile app
- API for developers
- Enterprise features

## Security & Privacy

- End-to-end encryption for file transfers
- Automatic file deletion after processing
- GDPR compliant data handling
- No file content logging or storage

## Support

For support, email support@pdfarabic.com or join our community discussions.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**PDF عربي** - Making Arabic document processing simple and accurate. 🚀
