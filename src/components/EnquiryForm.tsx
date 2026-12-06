import React, { useEffect, useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BorderlessCta } from './BorderlessCta';
import { BRAND_INFO } from '../data/brandContent';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  spaceCategory: 'residential' | 'commercial';
  flooringType: string;
  desiredColour: string;
  approximateArea: string;
  description: string;
  website_url: string; // honeypot
}

const INITIAL_FORM: FormState = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  spaceCategory: 'residential',
  flooringType: 'Metallic Epoxy',
  desiredColour: '',
  approximateArea: '',
  description: '',
  website_url: '',
};

export const EnquiryForm: React.FC = () => {
  const { lang } = useApp();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [photos, setPhotos] = useState<File[]>([]);
  const [csrfToken, setCsrfToken] = useState<string>('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    enquiryId: string;
    deliveryMode: 'smtp_sent' | 'pending_smtp_configuration';
  } | null>(null);
  const renderedAtRef = useRef<number>(Date.now());

  const fetchToken = async () => {
    try {
      const res = await fetch('/api/csrf-token', { cache: 'no-store' });
      const data = await res.json();
      if (data?.csrfToken) setCsrfToken(data.csrfToken);
    } catch {
      // Handled gracefully on submit if unavailable
    }
  };

  useEffect(() => {
    renderedAtRef.current = Date.now();
    fetchToken();
  }, []);

  const labels =
    lang === 'en'
      ? {
          fullName: 'Full Name *',
          phone: 'Phone *',
          email: 'Email *',
          location: 'Location / Municipality *',
          spaceCategory: 'Space Type *',
          residential: 'Residential',
          commercial: 'Commercial',
          flooringType: 'Flooring Type *',
          desiredColour: 'Desired Colour & Finish',
          approximateArea: 'Approximate Floor Area (sq ft / m²)',
          description: 'Project Description *',
          photos: 'Optional Project Photographs (Up to 3 · JPG, PNG, WebP · Max 5MB each)',
          choosePhotos: 'Attach site photographs',
          submit: 'SUBMIT PROJECT ENQUIRY',
          submitting: 'SENDING ENQUIRY...',
          placeholderLocation: 'e.g. San Juan, Bayamón, Ponce, Puerto Rico',
          placeholderColour: 'e.g. Silver & charcoal marble, champagne gold, grey poly flake',
          placeholderArea: 'e.g. 480 sq ft two-car garage',
          placeholderDesc:
            'Tell Luis Mendez about your current floor surface (concrete, tile, wood), timeline, and goals.',
        }
      : {
          fullName: 'Nombre Completo *',
          phone: 'Teléfono *',
          email: 'Correo Electrónico *',
          location: 'Ubicación / Municipio *',
          spaceCategory: 'Tipo de Espacio *',
          residential: 'Residencial',
          commercial: 'Comercial',
          flooringType: 'Sistema de Piso *',
          desiredColour: 'Color y Acabado Deseado',
          approximateArea: 'Área Aproximada del Piso (pies² / m²)',
          description: 'Descripción del Proyecto *',
          photos: 'Fotografías del Espacio Opcionales (Hasta 3 · JPG, PNG, WebP · Máx. 5MB c/u)',
          choosePhotos: 'Adjuntar fotos del espacio',
          submit: 'ENVIAR SOLICITUD DE COTIZACIÓN',
          submitting: 'ENVIANDO SOLICITUD...',
          placeholderLocation: 'Ej. San Juan, Bayamón, Ponce, Puerto Rico',
          placeholderColour: 'Ej. Mármol plata y carbón, champagne dorado, fleco gris',
          placeholderArea: 'Ej. Garaje de 480 pies cuadrados',
          placeholderDesc:
            'Cuéntele a Luis Mendez sobre su superficie actual (cemento, losa, madera) y el resultado que busca.',
        };

  const flooringOptions =
    lang === 'en'
      ? [
          'Metallic Epoxy (High-Gloss)',
          'Metallic Epoxy (Matte Finish)',
          'Decorative Flake Flooring',
          'Custom Colour Combination',
          'Epoxy Countertop',
          'Floor Transformation / Consultation',
        ]
      : [
          'Epoxy Metálico (Terminado Brilloso)',
          'Epoxy Metálico (Terminado Mate)',
          'Piso en Fleco / Hojuelas Decorativas',
          'Color Personalizado',
          'Tope de Cocina en Epoxy',
          'Transformación de Piso / Consulta',
        ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    const valid = selected.filter(
      (f) => ['image/jpeg', 'image/png', 'image/webp'].includes(f.type) && f.size <= 5 * 1024 * 1024
    );
    if (valid.length !== selected.length) {
      setServerError(
        lang === 'en'
          ? 'Some files were skipped. Only JPG, PNG, or WebP images under 5MB are allowed.'
          : 'Algunos archivos se omitieron. Solo se aceptan JPG, PNG o WebP menores de 5MB.'
      );
    } else {
      setServerError(null);
    }
    setPhotos((prev) => [...prev, ...valid].slice(0, 3));
    e.target.value = '';
  };

  const validateClient = (): Record<string, string> => {
    const errs: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      errs.fullName = lang === 'en' ? 'Please enter your full name.' : 'Ingrese su nombre completo.';
    }
    if (!/^[+\d\s().-]{7,25}$/.test(form.phone.trim())) {
      errs.phone = lang === 'en' ? 'Please enter a valid phone number.' : 'Ingrese un teléfono válido.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errs.email = lang === 'en' ? 'Please enter a valid email address.' : 'Ingrese un correo válido.';
    }
    if (form.location.trim().length < 2) {
      errs.location = lang === 'en' ? 'Please enter your project location.' : 'Indique la ubicación del proyecto.';
    }
    if (form.description.trim().length < 10) {
      errs.description =
        lang === 'en'
          ? 'Please describe your space (at least 10 characters).'
          : 'Describa su espacio (mínimo 10 caracteres).';
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    const clientErrors = validateClient();
    setFieldErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    setSubmitting(true);
    try {
      let tokenToUse = csrfToken;
      if (!tokenToUse) {
        const tokenRes = await fetch('/api/csrf-token', { cache: 'no-store' });
        const tokenJson = await tokenRes.json();
        tokenToUse = tokenJson?.csrfToken || '';
      }

      const payload = new FormData();
      payload.append('fullName', form.fullName.trim());
      payload.append('phone', form.phone.trim());
      payload.append('email', form.email.trim());
      payload.append('location', form.location.trim());
      payload.append('spaceCategory', form.spaceCategory);
      payload.append('flooringType', form.flooringType);
      payload.append('desiredColour', form.desiredColour.trim());
      payload.append('approximateArea', form.approximateArea.trim());
      payload.append('description', form.description.trim());
      payload.append('website_url', form.website_url);
      payload.append('renderedAt', String(renderedAtRef.current));
      photos.forEach((p) => payload.append('photos', p));

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'x-csrf-token': tokenToUse,
        },
        body: payload,
      });

      const data = await res.json();
      if (!res.ok || !data?.ok) {
        if (data?.errors) setFieldErrors(data.errors);
        setServerError(
          data?.message ||
            (lang === 'en'
              ? 'Unable to process enquiry right now.'
              : 'No se pudo procesar la solicitud en este momento.')
        );
        await fetchToken();
        return;
      }

      setResult({
        enquiryId: data.enquiryId,
        deliveryMode: data.deliveryMode,
      });
      setForm(INITIAL_FORM);
      setPhotos([]);
      setFieldErrors({});
      await fetchToken();
    } catch {
      setServerError(
        lang === 'en'
          ? 'Network error while sending enquiry. Please contact @mr.epoxyyy directly.'
          : 'Error de conexión al enviar. Puede escribir directamente a @mr.epoxyyy.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="py-12 border-t border-b border-[#303A46]/15">
        <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B87950]">
          {result.enquiryId}
        </p>
        <h3 className="font-display text-3xl md:text-4xl font-extrabold text-[#303A46] mt-3">
          {result.deliveryMode === 'smtp_sent'
            ? lang === 'en'
              ? 'Project Enquiry Received'
              : 'Solicitud de Cotización Enviada'
            : lang === 'en'
            ? 'Enquiry Validated · Mail Relay Pending Configuration'
            : 'Solicitud Validada · Correo SMTP Pendiente de Configuración'}
        </h3>
        <p className="text-[#303A46]/80 text-base leading-relaxed mt-4 max-w-2xl">
          {result.deliveryMode === 'smtp_sent'
            ? lang === 'en'
              ? 'Your project specifications have been delivered via SMTP. Thank you for reaching out to MR. EPOXYYY.'
              : 'Sus detalles del proyecto fueron enviados por correo. Gracias por contactar a MR. EPOXYYY.'
            : lang === 'en'
            ? `Your details passed validation and were recorded under reference ${result.enquiryId}. Because an official destination SMTP inbox has not been configured in environment variables yet, no outbound email was dispatched. For immediate response in Puerto Rico, message @mr.epoxyyy on Instagram/Threads or call ${BRAND_INFO.phoneDisplay}.`
            : `Sus datos fueron validados bajo la referencia ${result.enquiryId}. Como aún no se ha configurado un buzón SMTP oficial en las variables de entorno, no se envió correo saliente. Para atención directa en Puerto Rico, escriba a @mr.epoxyyy en Instagram/Threads o llame al ${BRAND_INFO.phoneDisplay}.`}
        </p>
        <div className="mt-8 flex flex-wrap gap-8">
          <BorderlessCta
            label={lang === 'en' ? 'MESSAGE @mr.epoxyyy ON INSTAGRAM' : 'ESCRIBIR A @mr.epoxyyy EN INSTAGRAM'}
            href={BRAND_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            tone="blue"
          />
          <BorderlessCta
            label={lang === 'en' ? 'SEND ANOTHER ENQUIRY' : 'ENVIAR OTRA CONSULTA'}
            onClick={() => setResult(null)}
            tone="slate"
          />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Honeypot anti-spam trap (hidden visually & from assistive tech) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_url">Website</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website_url}
          onChange={(e) => setForm({ ...form, website_url: e.target.value })}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          className="py-3 px-4 bg-[#F3EBDD] border-b-2 border-[#B87950] text-sm font-medium text-[#303A46]"
        >
          {serverError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996]">
            {labels.fullName}
          </label>
          <input
            id="fullName"
            type="text"
            required
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="editorial-input"
            placeholder="Luis / María..."
          />
          {fieldErrors.fullName && <p className="text-xs text-[#B87950] mt-1.5">{fieldErrors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996]">
            {labels.phone}
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="editorial-input"
            placeholder="787-000-0000"
          />
          {fieldErrors.phone && <p className="text-xs text-[#B87950] mt-1.5">{fieldErrors.phone}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996]">
            {labels.email}
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="editorial-input"
            placeholder="name@domain.com"
          />
          {fieldErrors.email && <p className="text-xs text-[#B87950] mt-1.5">{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="location" className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996]">
            {labels.location}
          </label>
          <input
            id="location"
            type="text"
            required
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            className="editorial-input"
            placeholder={labels.placeholderLocation}
          />
          {fieldErrors.location && <p className="text-xs text-[#B87950] mt-1.5">{fieldErrors.location}</p>}
        </div>

        <div>
          <span className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996] mb-3">
            {labels.spaceCategory}
          </span>
          <div className="flex items-center gap-8 pt-1">
            {(['residential', 'commercial'] as const).map((val) => (
              <label key={val} className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-medium text-[#303A46]">
                <input
                  type="radio"
                  name="spaceCategory"
                  value={val}
                  checked={form.spaceCategory === val}
                  onChange={() => setForm({ ...form, spaceCategory: val })}
                  className="accent-[#2862A4] w-4 h-4"
                />
                <span>{val === 'residential' ? labels.residential : labels.commercial}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="flooringType" className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996]">
            {labels.flooringType}
          </label>
          <select
            id="flooringType"
            value={form.flooringType}
            onChange={(e) => setForm({ ...form, flooringType: e.target.value })}
            className="editorial-input bg-transparent cursor-pointer"
          >
            {flooringOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="desiredColour" className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996]">
            {labels.desiredColour}
          </label>
          <input
            id="desiredColour"
            type="text"
            value={form.desiredColour}
            onChange={(e) => setForm({ ...form, desiredColour: e.target.value })}
            className="editorial-input"
            placeholder={labels.placeholderColour}
          />
        </div>

        <div>
          <label htmlFor="approximateArea" className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996]">
            {labels.approximateArea}
          </label>
          <input
            id="approximateArea"
            type="text"
            value={form.approximateArea}
            onChange={(e) => setForm({ ...form, approximateArea: e.target.value })}
            className="editorial-input"
            placeholder={labels.placeholderArea}
          />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996]">
          {labels.description}
        </label>
        <textarea
          id="description"
          rows={4}
          required
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="editorial-input resize-y"
          placeholder={labels.placeholderDesc}
        />
        {fieldErrors.description && <p className="text-xs text-[#B87950] mt-1.5">{fieldErrors.description}</p>}
      </div>

      <div>
        <p className="block text-xs font-semibold tracking-[0.14em] uppercase text-[#7B8996] mb-3">
          {labels.photos}
        </p>
        <label className="inline-flex items-center gap-3 py-2 text-sm font-semibold text-[#2862A4] hover:text-[#303A46] cursor-pointer transition-colors">
          <Upload className="w-4 h-4" aria-hidden="true" />
          <span>{labels.choosePhotos}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {photos.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-6 text-xs text-[#303A46]">
            {photos.map((file, idx) => (
              <div key={`${file.name}-${idx}`} className="inline-flex items-center gap-2 border-b border-[#303A46]/25 pb-1">
                <span>{file.name}</span>
                <button
                  type="button"
                  onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label={`Remove ${file.name}`}
                  className="text-[#7B8996] hover:text-[#B87950] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pt-2">
        <BorderlessCta
          type="submit"
          disabled={submitting}
          label={submitting ? labels.submitting : labels.submit}
          tone="slate"
        />
      </div>
    </form>
  );
};
