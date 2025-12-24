import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm } from '@inertiajs/react';
import { CheckCircle, GraduationCap, Info } from 'lucide-react';
import { useState } from 'react';

// Struktur Jurusan dan Prodi ITH
const DEPARTMENTS = {
    'teknologi_produksi_industri': {
        name: 'Teknologi Produksi dan Industri',
        programs: [
            'Ilmu Komputer', 'Teknologi Pangan', 'Teknik Metalurgi',
            'Teknik Sistem Energi', 'Teknik Arsitektur', 'Teknik Sipil',
            'Teknik Lingkungan', 'Teknik Mesin', 'Teknik Robotika & Kecerdasan Buatan',
            'Teknik Perkapalan', 'Teknik Industri'
        ]
    },
    'sains': {
        name: 'Sains',
        programs: [
            'Sistem Informasi', 'Matematika', 'Sains Aktuaria',
            'Sains Data', 'Bioteknologi'
        ]
    }
};

interface ProdiSelectionProps {
    biodata: any;
}

export default function ProdiSelection({ biodata }: ProdiSelectionProps) {
    const [selectedDepartments, setSelectedDepartments] = useState<string[]>([]);
    const [availablePrograms, setAvailablePrograms] = useState<string[]>([]);

    const { data, setData, post, processing, errors } = useForm({
        prodi_1: '',
        prodi_2: '',
        prodi_3: '',
    });

    const handleDepartmentToggle = (deptKey: string) => {
        let newDepts: string[];
        if (selectedDepartments.includes(deptKey)) {
            newDepts = selectedDepartments.filter(d => d !== deptKey);
        } else {
            newDepts = [...selectedDepartments, deptKey];
        }
        setSelectedDepartments(newDepts);

        // Update available programs from selected departments
        const programs = newDepts.flatMap(dept => DEPARTMENTS[dept as keyof typeof DEPARTMENTS].programs);
        setAvailablePrograms(programs);

        // Reset selections if programs no longer available
        if (!programs.includes(data.prodi_1)) setData('prodi_1', '');
        if (!programs.includes(data.prodi_2)) setData('prodi_2', '');
        if (!programs.includes(data.prodi_3)) setData('prodi_3', '');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!data.prodi_1) {
            alert('Pilih minimal 1 program studi');
            return;
        }
        post('/selection/prodi');
    };

    const isProdiSelected = (prodi: string) => {
        return [data.prodi_1, data.prodi_2, data.prodi_3].includes(prodi);
    };

    // Already submitted view
    if (biodata?.prodi_1) {
        return (
            <AppLayout breadcrumbs={[{ title: 'Pilih Program Studi', href: '/selection/prodi' }]}>
                <Head title="Program Studi" />
                <div className="flex flex-col items-center justify-center min-h-[70vh] p-4">
                    <Card className="max-w-2xl w-full">
                        <CardHeader className="text-center bg-green-50">
                            <div className="mx-auto bg-green-600 text-white p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                                <CheckCircle className="w-8 h-8" />
                            </div>
                            <CardTitle className="text-2xl text-green-800">Pilihan Program Studi Tersimpan!</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-3">
                            <div className="p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
                                <p className="text-sm text-gray-600 mb-1">Pilihan 1</p>
                                <p className="font-bold text-blue-900">{biodata.prodi_1}</p>
                            </div>
                            {biodata.prodi_2 && (
                                <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                                    <p className="text-sm text-gray-600 mb-1">Pilihan 2</p>
                                    <p className="font-bold text-gray-700">{biodata.prodi_2}</p>
                                </div>
                            )}
                            {biodata.prodi_3 && (
                                <div className="p-4 bg-purple-50 border-l-4 border-purple-500 rounded">
                                    <p className="text-sm text-gray-600 mb-1">Pilihan 3</p>
                                    <p className="font-bold text-gray-700">{biodata.prodi_3}</p>
                                </div>
                            )}
                            <Button onClick={() => router.get('/dashboard')} className="w-full mt-4 bg-blue-600">
                                Kembali ke Dashboard
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </AppLayout>
        );
    }

    // Selection form
    return (
        <AppLayout breadcrumbs={[{ title: 'Pilih Program Studi', href: '/selection/prodi' }]}>
            <Head title="Pilih Program Studi" />
            <div className="flex flex-col items-center justify-center min-h-[75vh] p-4">
                <Card className="max-w-4xl w-full">
                    <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
                        <div className="flex items-center gap-3">
                            <div className="bg-white/20 p-3 rounded-lg">
                                <GraduationCap className="w-8 h-8" />
                            </div>
                            <div>
                                <CardTitle className="text-2xl">Pilih Program Studi</CardTitle>
                                <CardDescription className="text-blue-100">
                                    Pilih jurusan terlebih dahulu, lalu pilih maksimal 3 program studi
                                </CardDescription>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="pt-6 space-y-6">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                            <div className="text-sm text-blue-800">
                                <p className="font-semibold mb-1">Cara Memilih:</p>
                                <ol className="list-decimal list-inside space-y-1 text-blue-700">
                                    <li>Centang jurusan yang diminati (bisa lebih dari 1)</li>
                                    <li>Pilih maksimal 3 program studi dari jurusan yang dipilih</li>
                                    <li>Urutan pilihan menentukan prioritas</li>
                                </ol>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Step 1: Select Departments */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <Badge className="bg-blue-600">Step 1</Badge>
                                    <Label className="text-base font-semibold">Pilih Jurusan (bisa lebih dari 1)</Label>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                    {Object.entries(DEPARTMENTS).map(([key, dept]) => (
                                        <div key={key} className="flex items-center space-x-3 border rounded-lg p-4 hover:bg-gray-50">
                                            <Checkbox
                                                id={key}
                                                checked={selectedDepartments.includes(key)}
                                                onCheckedChange={() => handleDepartmentToggle(key)}
                                            />
                                            <label
                                                htmlFor={key}
                                                className="text-sm font-medium leading-none cursor-pointer flex-1"
                                            >
                                                {dept.name}
                                                <span className="text-xs text-gray-500 block mt-1">({dept.programs.length} program studi)</span>
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Step 2: Select Programs (only if departments selected) */}
                            {selectedDepartments.length > 0 && (
                                <>
                                    <div className="border-t pt-4 space-y-4">
                                        <div className="flex items-center gap-2">
                                            <Badge className="bg-green-600">Step 2</Badge>
                                            <Label className="text-base font-semibold">Pilih Program Studi ({availablePrograms.length} tersedia)</Label>
                                        </div>

                                        {/* Prodi 1 */}
                                        <div className="space-y-2">
                                            <Label>Pilihan 1 <span className="text-red-500">*</span></Label>
                                            <Select value={data.prodi_1} onValueChange={(val) => setData('prodi_1', val)}>
                                                <SelectTrigger className="h-11">
                                                    <SelectValue placeholder="-- Pilih Program Studi --" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {availablePrograms.map((prog) => (
                                                        <SelectItem key={prog} value={prog} disabled={isProdiSelected(prog)}>
                                                            {prog}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            {errors.prodi_1 && <p className="text-sm text-red-600">{errors.prodi_1}</p>}
                                        </div>

                                        {/* Prodi 2 */}
                                        <div className="space-y-2">
                                            <Label>Pilihan 2 (Opsional)</Label>
                                            <Select value={data.prodi_2} onValueChange={(val) => setData('prodi_2', val)}>
                                                <SelectTrigger className="h-11">
                                                    <SelectValue placeholder="-- Pilih Program Studi (Opsional) --" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {availablePrograms.map((prog) => (
                                                        <SelectItem key={prog} value={prog} disabled={isProdiSelected(prog)}>
                                                            {prog}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>

                                        {/* Prodi 3 */}
                                        <div className="space-y-2">
                                            <Label>Pilihan 3 (Opsional)</Label>
                                            <Select value={data.prodi_3} onValueChange={(val) => setData('prodi_3', val)}>
                                                <SelectTrigger className="h-11">
                                                    <SelectValue placeholder="-- Pilih Program Studi (Opsional) --" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {availablePrograms.map((prog) => (
                                                        <SelectItem key={prog} value={prog} disabled={isProdiSelected(prog)}>
                                                            {prog}
                                                        </SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </>
                            )}

                            {/* Submit */}
                            <div className="flex gap-3 pt-4 border-t">
                                <Button type="button" variant="outline" className="flex-1" onClick={() => router.get('/dashboard')}>
                                    Kembali
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={processing || !data.prodi_1 || selectedDepartments.length === 0}
                                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Pilihan'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
