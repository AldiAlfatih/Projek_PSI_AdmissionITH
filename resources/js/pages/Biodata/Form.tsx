import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { CheckCircle2, ChevronLeft, ChevronRight, Save } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

// Constants
const OCCUPATION_OPTIONS = [
    "Tidak Bekerja",
    "Nelayan",
    "Petani",
    "Peternak",
    "PNS / TNI / Polri",
    "Karyawan Swasta",
    "Wiraswasta / Pedagang",
    "Wirausaha",
    "Buruh",
    "Pensiunan",
    "Sudah Meninggal",
    "Lainnya"
];

const SCHOOL_MAJORS = [
    "IPA", "IPS", "Bahasa",
    "SMK Teknik", "SMK Pariwisata", "SMK Akuntansi", "SMK TKJ", "SMK Lainnya",
    "Agama (MA)", "Lainnya"
];

const INCOME_OPTIONS = [
    "Kurang dari Rp 500.000",
    "Rp 500.000 - Rp 999.999",
    "Rp 1.000.000 - Rp 1.999.999",
    "Rp 2.000.000 - Rp 4.999.999",
    "Rp 5.000.000 - Rp 20.000.000",
    "Lebih dari Rp 20.000.000",
    "Tidak Berpenghasilan"
];

// Helper to determine if value is in standard options
const getOccupationValue = (val: string) => {
    if (!val) return "";
    return OCCUPATION_OPTIONS.includes(val) ? val : "Lainnya";
};

// ... existing imports ...

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Beranda',
        href: '/dashboard',
    },
    {
        title: 'Biodata Peserta',
        href: '/biodata',
    },
];

interface BiodataProps {
    biodata: any;
}

export default function BiodataForm({ biodata }: BiodataProps) {
    const { auth } = usePage().props as any;
    const [currentStep, setCurrentStep] = useState(1);
    const { toast } = useToast();

    // Initialize form with biodata prop
    const { data, setData, post, processing, errors, reset } = useForm({
        key: biodata?.id || 'new', // Force re-init if ID changes
        nisn: biodata?.nisn || '',
        nik: biodata?.nik || '',
        full_name: biodata?.full_name || auth.user.name,
        gender: biodata?.gender || 'L',
        place_of_birth: biodata?.place_of_birth || '',
        date_of_birth: biodata?.date_of_birth || '',
        phone: biodata?.phone || '',
        address: biodata?.address || '',
        // Parent Data
        father_name: biodata?.father_name || '',
        father_occupation: getOccupationValue(biodata?.father_occupation) || '',
        father_occupation_other: !OCCUPATION_OPTIONS.includes(biodata?.father_occupation) ? biodata?.father_occupation : '',
        mother_name: biodata?.mother_name || '',
        mother_occupation: getOccupationValue(biodata?.mother_occupation) || '',
        mother_occupation_other: !OCCUPATION_OPTIONS.includes(biodata?.mother_occupation) ? biodata?.mother_occupation : '',
        parent_phone: biodata?.parent_phone || '',
        parent_income: biodata?.parent_income || '',
        // School Data
        school_origin: biodata?.school_origin || '',
        npsn: biodata?.npsn || '',
        school_major: biodata?.school_major || '',
        graduation_year: biodata?.graduation_year?.toString() || new Date().getFullYear().toString(),
        // Files (we don't pre-fill file inputs, but we show existing)
        pas_foto: null as File | null,
        ktp_kk: null as File | null,
        ijazah_skl: null as File | null,

        disclaimer_agreed: false, // Must agree every time? Or pre-fill if submitted?
    });

    // Sync if biodata updates
    useEffect(() => {
        if (biodata) {
            setData((prev) => ({
                ...prev,
                full_name: biodata.full_name || prev.full_name,
            }));
        }
    }, [biodata]);

    const isSubmitted = biodata?.status === 'submitted' || biodata?.status === 'verified';

    const steps = [
        { number: 1, title: 'Data Diri', description: 'Informasi pribadi peserta' },
        { number: 2, title: 'Data Orang Tua', description: 'Informasi orang tua/wali' },
        { number: 3, title: 'Data Sekolah', description: 'Asal sekolah dan kelulusan' },
        { number: 4, title: 'Upload Dokumen', description: 'Berkas persyaratan' },
        { number: 5, title: 'Review & Simpan', description: 'Pengecekan data akhir' },
    ];

    // Helper to check if income should be disabled
    const shouldDisableIncome = useMemo(() => {
        const nonEarner = ["Tidak Bekerja", "Sudah Meninggal"];
        // If both parents are non-earners?
        return nonEarner.includes(getOccupationValue(data.father_occupation)) &&
            nonEarner.includes(getOccupationValue(data.mother_occupation));
        // Wait, if Father is passed away and Mother is working, income is NOT 0.
        // So income is 0 only if BOTH are non-earners.
    }, [data.father_occupation, data.mother_occupation]);

    // Side effect to update income when disability changes
    useEffect(() => {
        const nonEarner = ["Tidak Bekerja", "Sudah Meninggal"];
        // Check individual values directly from data (which might mean 'Lainnya: ...' -> not non-earner)
        const fatherNon = nonEarner.includes(data.father_occupation);
        const motherNon = nonEarner.includes(data.mother_occupation);

        if (fatherNon && motherNon) {
            if (data.parent_income !== "Tidak Berpenghasilan") {
                setData('parent_income', "Tidak Berpenghasilan");
            }
        }
    }, [data.father_occupation, data.mother_occupation]);

    // ... steps ...

    // Handlers
    const handleNikChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value.replace(/\D/g, '').slice(0, 16);
        setData('nik', val);
    };

    const handleFileChange = (field: 'pas_foto' | 'ktp_kk' | 'ijazah_skl', file: File | null) => {
        setData(field, file);
    };

    const saveDraft = (nextStepIdx?: number) => {
        router.post('/biodata', {
            _method: 'post',
            ...data,
            is_draft: true,
        }, {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                toast({
                    title: "Draft Disimpan",
                    description: "Progress Anda telah tersimpan otomatis.",
                    duration: 2000
                });
                if (nextStepIdx) {
                    setCurrentStep(nextStepIdx);
                }
            },
            onError: (err) => {
                console.error("Draft save failed", err);
                if (nextStepIdx) {
                    setCurrentStep(nextStepIdx);
                }
            }
        });
    };

    const nextStep = (e: React.FormEvent) => {
        e.preventDefault();
        // Trigger draft save
        saveDraft(currentStep + 1);
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        router.post('/biodata', {
            _method: 'post',
            ...data,
            is_draft: false
        }, {
            onSuccess: () => {
                toast({
                    title: "Berhasil!",
                    description: "Biodata berhasil disimpan permanen.",
                    duration: 3000
                });
                // Redirect to dashboard after successful save
                setTimeout(() => {
                    router.get('/dashboard');
                }, 1500);
            },
        });
    };

    // Validation Check
    const isFormValid = useMemo(() => {
        // Step 1: Data Diri
        const step1Valid = data.nik.length === 16 &&
            data.nisn &&
            data.full_name &&
            data.place_of_birth &&
            data.date_of_birth &&
            data.gender &&
            data.phone &&
            data.address;

        // Step 2: Data Orang Tua
        const step2Valid = data.father_name &&
            data.father_occupation &&
            data.mother_name &&
            data.mother_occupation &&
            data.parent_phone &&
            data.parent_income;

        // Step 3: Data Sekolah
        const step3Valid = data.school_origin &&
            data.npsn &&
            data.school_major &&
            data.graduation_year;

        // Step 4: Documents (Check if new file uploaded OR existing file in DB)
        const hasPasFoto = data.pas_foto || biodata?.pas_foto_path;
        const hasKtp = data.ktp_kk || biodata?.ktp_kk_path;
        const hasIjazah = data.ijazah_skl || biodata?.ijazah_skl_path;

        const step4Valid = hasPasFoto && hasKtp && hasIjazah;

        return step1Valid && step2Valid && step3Valid && step4Valid;
    }, [data, biodata]);

    const isStepComplete = (stepId: number) => stepId < currentStep;
    const isCurrentStep = (stepId: number) => stepId === currentStep;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pengisian Biodata" />

            <div className="flex flex-col gap-6 p-4 md:p-6 max-w-5xl mx-auto w-full">
                <div className="bg-[#1f4e5f] text-white rounded-xl p-6 shadow-md">
                    <h1 className="text-2xl font-bold">Formulir Biodata Peserta</h1>
                    <p className="text-blue-100">Lengkapi data diri Anda dengan benar dan valid.</p>
                </div>

                <div className="flex flex-col md:flex-row gap-6">
                    {/* Steps Sidebar */}
                    <Card className="md:w-1/4 h-fit">
                        <CardHeader>
                            <CardTitle className="text-lg">Progress Pengisian</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {steps.map((step) => (
                                <div
                                    key={step.number}
                                    className={`flex gap-3 ${isSubmitted ? 'cursor-pointer hover:bg-gray-50 -mx-2 px-2 py-1 rounded transition-colors' : ''}`}
                                    onClick={() => isSubmitted && setCurrentStep(step.number)}
                                >
                                    <div className="flex flex-col items-center">
                                        <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 
                                            ${isStepComplete(step.number) ? 'bg-green-500 border-green-500 text-white' :
                                                isCurrentStep(step.number) ? 'border-[#1f4e5f] text-[#1f4e5f]' : 'border-gray-300 text-gray-300'}`}>
                                            {isStepComplete(step.number) ? <CheckCircle2 className="w-5 h-5" /> : step.number}
                                        </div>
                                        {step.number !== steps.length && (
                                            <div className={`w-0.5 h-full mt-2 min-h-[20px] 
                                                ${isStepComplete(step.number) ? 'bg-green-500' : 'bg-gray-200'}`} />
                                        )}
                                    </div>
                                    <div className={`flex flex-col pb-6 ${isCurrentStep(step.number) ? 'text-[#1f4e5f]' : 'text-gray-500'}`}>
                                        <span className="font-bold text-sm">{step.title}</span>
                                        <span className="text-xs">{step.description}</span>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    {/* Form Area */}
                    <Card className="md:w-3/4">
                        <form onSubmit={currentStep === 5 ? submit : nextStep}>
                            <CardHeader>
                                <CardTitle>{steps[currentStep - 1].title}</CardTitle>
                                <CardDescription>Step {currentStep} of {steps.length}</CardDescription>
                            </CardHeader>

                            <CardContent className="space-y-4">
                                {/* Step 1: Data Diri */}
                                {currentStep === 1 && (
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="nik">NIK (Nomor Induk Kependudukan) *</Label>
                                                <Input
                                                    id="nik"
                                                    value={data.nik}
                                                    onChange={handleNikChange}
                                                    required
                                                    placeholder="16 digit angka sesuai KTP/KK"
                                                    minLength={16}
                                                    maxLength={16}
                                                />
                                                {data.nik.length > 0 && data.nik.length !== 16 && <p className="text-yellow-600 text-xs">NIK harus 16 digit.</p>}
                                                {errors.nik && <p className="text-red-500 text-sm">{errors.nik}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="nisn">NISN *</Label>
                                                <Input id="nisn" value={data.nisn} onChange={e => setData('nisn', e.target.value)} required placeholder="10 digit NISN" />
                                                {errors.nisn && <p className="text-red-500 text-sm">{errors.nisn}</p>}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="full_name">Nama Lengkap *</Label>
                                            <Input id="full_name" value={data.full_name} onChange={e => setData('full_name', e.target.value)} required />
                                            {errors.full_name && <p className="text-red-500 text-sm">{errors.full_name}</p>}
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="place_of_birth">Tempat Lahir *</Label>
                                                <Input id="place_of_birth" value={data.place_of_birth} onChange={e => setData('place_of_birth', e.target.value)} required />
                                                {errors.place_of_birth && <p className="text-red-500 text-sm">{errors.place_of_birth}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="date_of_birth">Tanggal Lahir *</Label>
                                                <Input id="date_of_birth" type="date" value={data.date_of_birth} onChange={e => setData('date_of_birth', e.target.value)} required />
                                                {errors.date_of_birth && <p className="text-red-500 text-sm">{errors.date_of_birth}</p>}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="gender">Jenis Kelamin *</Label>
                                                <Select value={data.gender} onValueChange={val => setData('gender', val)} disabled={isSubmitted}>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Pilih Jenis Kelamin" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="L">Laki-laki</SelectItem>
                                                        <SelectItem value="P">Perempuan</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">Nomor HP / WhatsApp *</Label>
                                                <Input id="phone" value={data.phone} onChange={e => setData('phone', e.target.value)} required placeholder="08..." disabled={isSubmitted} />
                                                {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="address">Alamat Lengkap *</Label>
                                            <Textarea id="address" value={data.address} onChange={e => setData('address', e.target.value)} required placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota/Kabupaten" disabled={isSubmitted} />
                                            {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}
                                        </div>
                                    </div>
                                )}

                                {/* Step 2: Data Orang Tua */}
                                {currentStep === 2 && (
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="father_name">Nama Ayah *</Label>
                                                <Input id="father_name" value={data.father_name} onChange={e => setData('father_name', e.target.value)} required disabled={isSubmitted} />
                                                {errors.father_name && <p className="text-red-500 text-sm">{errors.father_name}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="father_occupation">Pekerjaan Ayah *</Label>
                                                <Select
                                                    value={getOccupationValue(data.father_occupation)}
                                                    onValueChange={(val) => {
                                                        if (val === "Lainnya") {
                                                            setData('father_occupation', ''); // Reset to empty to prompt input, or distinct indicator
                                                        } else {
                                                            setData('father_occupation', val);
                                                        }
                                                    }}
                                                    disabled={isSubmitted}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Pilih Pekerjaan" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {OCCUPATION_OPTIONS.map((opt) => (
                                                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                                {/* If value matches nothing in list or user explicitly selected "Lainnya" (which we handle by clearing or specific string), show input. 
                                                    Logic: If getOccupationValue returns "Lainnya", it means it's not in the list OR it is explicit "Lainnya". 
                                                    However, if it's "Lainnya" from helper, it might be a custom string. 
                                                 */}
                                                {getOccupationValue(data.father_occupation) === "Lainnya" && (
                                                    <Input
                                                        className="mt-2"
                                                        placeholder="Sebutkan pekerjaan spesifik..."
                                                        value={OCCUPATION_OPTIONS.includes(data.father_occupation) ? "" : data.father_occupation}
                                                        onChange={(e) => setData('father_occupation', e.target.value)}
                                                        disabled={isSubmitted}
                                                    />
                                                )}
                                                {errors.father_occupation && <p className="text-red-500 text-sm">{errors.father_occupation}</p>}
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="mother_name">Nama Ibu *</Label>
                                                <Input id="mother_name" value={data.mother_name} onChange={e => setData('mother_name', e.target.value)} required disabled={isSubmitted} />
                                                {errors.mother_name && <p className="text-red-500 text-sm">{errors.mother_name}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="mother_occupation">Pekerjaan Ibu *</Label>
                                                <Select
                                                    value={getOccupationValue(data.mother_occupation)}
                                                    onValueChange={(val) => {
                                                        if (val === "Lainnya") {
                                                            setData('mother_occupation', '');
                                                        } else {
                                                            setData('mother_occupation', val);
                                                        }
                                                    }}
                                                    disabled={isSubmitted}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Pilih Pekerjaan" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {OCCUPATION_OPTIONS.map((opt) => (
                                                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                                {getOccupationValue(data.mother_occupation) === "Lainnya" && (
                                                    <Input
                                                        className="mt-2"
                                                        placeholder="Sebutkan pekerjaan spesifik..."
                                                        value={OCCUPATION_OPTIONS.includes(data.mother_occupation) ? "" : data.mother_occupation}
                                                        onChange={(e) => setData('mother_occupation', e.target.value)}
                                                        disabled={isSubmitted}
                                                    />
                                                )}
                                                {errors.mother_occupation && <p className="text-red-500 text-sm">{errors.mother_occupation}</p>}
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="parent_phone">Nomor HP Orang Tua *</Label>
                                                <Input id="parent_phone" value={data.parent_phone} onChange={e => setData('parent_phone', e.target.value)} required placeholder="08..." disabled={isSubmitted} />
                                                {errors.parent_phone && <p className="text-red-500 text-sm">{errors.parent_phone}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="parent_income">Penghasilan Orang Tua (Total/Bulan) *</Label>
                                                <Select
                                                    value={data.parent_income}
                                                    onValueChange={val => setData('parent_income', val)}
                                                    disabled={shouldDisableIncome || isSubmitted}
                                                >
                                                    <SelectTrigger>
                                                        <SelectValue placeholder={shouldDisableIncome ? "Tidak Berpenghasilan" : "Pilih Range Penghasilan"} />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        {INCOME_OPTIONS.map((opt) => (
                                                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                                {errors.parent_income && <p className="text-red-500 text-sm">{errors.parent_income}</p>}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Step 3: Data Sekolah */}
                                {currentStep === 3 && (
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="school_origin">Asal Sekolah (SMA/SMK/MA) *</Label>
                                                <Input
                                                    id="school_origin"
                                                    value={data.school_origin}
                                                    onChange={e => setData('school_origin', e.target.value)}
                                                    required
                                                    placeholder="Nama Sekolah Lengkap"
                                                    disabled={isSubmitted}
                                                />
                                                {errors.school_origin && <p className="text-red-500 text-sm">{errors.school_origin}</p>}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="npsn">NPSN (Nomor Pokok Sekolah Nasional)</Label>
                                                <Input
                                                    id="npsn"
                                                    value={data.npsn}
                                                    onChange={e => setData('npsn', e.target.value)}
                                                    placeholder="Cek di dashboard sekolah"
                                                    disabled={isSubmitted}
                                                />
                                                {errors.npsn && <p className="text-red-500 text-sm">{errors.npsn}</p>}
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="school_major">Jurusan Sekolah *</Label>
                                            <Select value={data.school_major} onValueChange={(val) => setData('school_major', val)} disabled={isSubmitted}>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Pilih Jurusan" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {SCHOOL_MAJORS.map((opt) => (
                                                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {errors.school_major && <p className="text-red-500 text-sm">{errors.school_major}</p>}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="graduation_year">Tahun Lulus *</Label>
                                            <Input
                                                id="graduation_year"
                                                type="number"
                                                value={data.graduation_year}
                                                onChange={e => setData('graduation_year', e.target.value)}
                                                required
                                                placeholder="YYYY"
                                                disabled={isSubmitted}
                                            // Removed min/max attributes to allow any input, but validation will apply
                                            />
                                            {errors.graduation_year && <p className="text-red-500 text-sm">{errors.graduation_year}</p>}

                                            {/* Smart Validation Message */}
                                            {data.graduation_year && (parseInt(data.graduation_year) < new Date().getFullYear() - 2 || parseInt(data.graduation_year) > new Date().getFullYear()) ? (
                                                <div className="text-yellow-600 text-xs mt-1 flex items-center gap-1">
                                                    ⚠️ Tahun lulus Anda di luar rentang {new Date().getFullYear() - 2}-{new Date().getFullYear()}. Anda mungkin tidak memenuhi syarat jalur ini.
                                                </div>
                                            ) : (
                                                <p className="text-xs text-green-600 mt-1">✓ Tahun lulus memenuhi syarat.</p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Step 4: Upload Dokumen */}
                                {currentStep === 4 && (
                                    <div className="space-y-6 py-4">
                                        <div className="border p-4 rounded-lg bg-blue-50 text-blue-800 text-sm mb-4">
                                            <strong>Catatan Upload:</strong>
                                            <ul className="list-disc pl-5 mt-1 space-y-1">
                                                <li>Pas Foto: Format JPG/PNG, Max 2MB. Wajah terlihat jelas.</li>
                                                <li>Scan KTP/KK & Ijazah: Format PDF, Max 2MB per file. Tulisan harus terbaca.</li>
                                            </ul>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="pas_foto">Pas Foto (3x4 / 4x6) *</Label>
                                            {biodata?.pas_foto_path ? (
                                                <div className="mb-4">
                                                    <p className="text-sm text-green-600 font-medium flex items-center mb-2">
                                                        <CheckCircle2 className="w-4 h-4 mr-1" /> File Tersimpan
                                                    </p>
                                                    <img
                                                        src={`/storage/${biodata.pas_foto_path}`}
                                                        alt="Pas Foto"
                                                        className="w-24 h-32 object-cover border rounded shadow-sm"
                                                    />
                                                </div>
                                            ) : (
                                                <p className="text-sm text-gray-500 mb-2">Belum ada file diupload.</p>
                                            )}
                                            {!isSubmitted && (
                                                <Input
                                                    id="pas_foto"
                                                    type="file"
                                                    accept="image/png, image/jpeg"
                                                    onChange={(e) => handleFileChange('pas_foto', e.target.files?.[0] || null)}
                                                />
                                            )}
                                            {errors.pas_foto && <p className="text-red-500 text-sm">{errors.pas_foto}</p>}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="ktp_kk">Scan KTP atau Kartu Keluarga *</Label>
                                            {biodata?.ktp_kk_path ? (
                                                <div className="mb-4 flex items-center space-x-4">
                                                    <p className="text-sm text-green-600 font-medium flex items-center">
                                                        <CheckCircle2 className="w-4 h-4 mr-1" /> File Tersimpan
                                                    </p>
                                                    <a
                                                        href={`/storage/${biodata.ktp_kk_path}`}
                                                        target="_blank"
                                                        className="text-sm text-blue-600 hover:underline"
                                                    >
                                                        Lihat File
                                                    </a>
                                                </div>
                                            ) : (
                                                <p className="text-sm text-gray-500 mb-2">Belum ada file diupload.</p>
                                            )}
                                            {!isSubmitted && (
                                                <Input
                                                    id="ktp_kk"
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={(e) => handleFileChange('ktp_kk', e.target.files?.[0] || null)}
                                                />
                                            )}
                                            {errors.ktp_kk && <p className="text-red-500 text-sm">{errors.ktp_kk}</p>}
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="ijazah_skl">Scan Ijazah atau SKL (Surat Keterangan Lulus) *</Label>
                                            {biodata?.ijazah_skl_path ? (
                                                <div className="mb-4 flex items-center space-x-4">
                                                    <p className="text-sm text-green-600 font-medium flex items-center">
                                                        <CheckCircle2 className="w-4 h-4 mr-1" /> File Tersimpan
                                                    </p>
                                                    <a
                                                        href={`/storage/${biodata.ijazah_skl_path}`}
                                                        target="_blank"
                                                        className="text-sm text-blue-600 hover:underline"
                                                    >
                                                        Lihat File
                                                    </a>
                                                </div>
                                            ) : (
                                                <p className="text-sm text-gray-500 mb-2">Belum ada file diupload.</p>
                                            )}
                                            {!isSubmitted && (
                                                <Input
                                                    id="ijazah_skl"
                                                    type="file"
                                                    accept="application/pdf"
                                                    onChange={(e) => handleFileChange('ijazah_skl', e.target.files?.[0] || null)}
                                                />
                                            )}
                                            {errors.ijazah_skl && <p className="text-red-500 text-sm">{errors.ijazah_skl}</p>}
                                        </div>
                                    </div>
                                )}

                                {/* Step 5: Review & Simpan */}
                                {currentStep === 5 && (
                                    <div className="space-y-6 py-4">
                                        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-sm text-yellow-800">
                                            Mohon periksa kembali data Anda sebelum menyimpan. Pastikan semua data valid dan sesuai dengan dokumen asli.
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <h3 className="font-bold text-[#1f4e5f] border-b pb-2 mb-3">Data Diri</h3>
                                                <dl className="grid grid-cols-1 gap-2 text-sm">
                                                    <div><dt className="text-gray-500">NIK</dt><dd>{data.nik}</dd></div>
                                                    <div><dt className="text-gray-500">Nama</dt><dd>{data.full_name}</dd></div>
                                                    <div><dt className="text-gray-500">TTL</dt><dd>{data.place_of_birth}, {data.date_of_birth}</dd></div>
                                                </dl>
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-[#1f4e5f] border-b pb-2 mb-3">Data Sekolah</h3>
                                                <dl className="grid grid-cols-1 gap-2 text-sm">
                                                    <div><dt className="text-gray-500">Asal Sekolah</dt><dd>{data.school_origin}</dd></div>
                                                    <div><dt className="text-gray-500">Jurusan</dt><dd>{data.school_major}</dd></div>
                                                    <div><dt className="text-gray-500">Tahun Lulus</dt><dd>{data.graduation_year}</dd></div>
                                                </dl>
                                            </div>
                                        </div>

                                        {/* Disclaimer Checkbox */}
                                        <div className="flex items-start space-x-2 border p-4 rounded-md bg-yellow-50 border-yellow-200 text-yellow-900 mt-6 col-span-2">
                                            <Checkbox
                                                id="disclaimer"
                                                checked={data.disclaimer_agreed}
                                                onCheckedChange={(checked: boolean) => setData('disclaimer_agreed', checked)}
                                            />
                                            <div className="grid gap-1.5 leading-none">
                                                <label
                                                    htmlFor="disclaimer"
                                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                >
                                                    Pernyataan Kebenaran Data
                                                </label>
                                                <p className="text-sm text-muted-foreground">
                                                    Saya menyatakan bahwa data yang saya isikan adalah benar. Jika dikemudian hari ditemukan ketidaksesuaian, saya bersedia menerima sanksi pembatalan kelulusan.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </CardContent>

                            <CardFooter className="flex justify-between border-t pt-6">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={prevStep}
                                    disabled={currentStep === 1}
                                    className="min-w-[100px]"
                                >
                                    <ChevronLeft className="mr-2 h-4 w-4" /> Sebelumnya
                                </Button>

                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={() => saveDraft()}
                                    className="text-[#1f4e5f]"
                                >
                                    <Save className="mr-2 h-4 w-4" /> Simpan Draft
                                </Button>

                                {currentStep < 5 ? (
                                    <Button
                                        type="submit" // Triggers nextStep via form onSubmit
                                        className="bg-[#1f4e5f] hover:bg-[#163a47] min-w-[100px]"
                                    >
                                        Selanjutnya <ChevronRight className="ml-2 h-4 w-4" />
                                    </Button>
                                ) : (
                                    <Button
                                        type="submit"
                                        disabled={processing || !data.disclaimer_agreed || !isFormValid}
                                        className="bg-green-600 hover:bg-green-700 min-w-[100px]"
                                    >
                                        <Save className="mr-2 h-4 w-4" /> Simpan Permanen
                                    </Button>
                                )}
                            </CardFooter>
                        </form>
                    </Card>
                </div>
            </div>
        </AppLayout>
    );
}
