import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { AlertCircle, CheckCircle2, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

// Mock exam questions
const examQuestions = [
    {
        id: 1,
        section: "Penalaran Umum",
        question: "Semua mahasiswa ITH adalah orang yang pandai. Sebagian orang yang pandai adalah atlet. Kesimpulan yang tepat adalah...",
        options: [
            "Semua mahasiswa ITH adalah atlet",
            "Sebagian mahasiswa ITH mungkin atlet",
            "Tidak ada mahasiswa ITH yang atlet",
            "Sebagian atlet pasti mahasiswa ITH"
        ],
        correctAnswer: 1
    },
    {
        id: 2,
        section: "Penalaran Umum",
        question: "Jika A lebih tinggi dari B, dan B lebih tinggi dari C, maka...",
        options: [
            "A sama tinggi dengan C",
            "A lebih tinggi dari C",
            "C lebih tinggi dari A",
            "Tidak dapat ditentukan"
        ],
        correctAnswer: 1
    },
    {
        id: 3,
        section: "Pemahaman Bacaan",
        question: "Bacaan: 'Teknologi AI telah berkembang pesat dalam dekade terakhir, membawa dampak signifikan terhadap berbagai sektor industri.' Ide pokok paragraf adalah...",
        options: [
            "Teknologi semakin canggih",
            "Perkembangan pesat AI dan dampaknya pada industri",
            "Industri membutuhkan teknologi",
            "Dekade terakhir penuh inovasi"
        ],
        correctAnswer: 1
    },
    {
        id: 4,
        section: "Pengetahuan Kuantitatif",
        question: "Jika 2x + 5 = 15, maka nilai x adalah...",
        options: [
            "3",
            "5",
            "7",
            "10"
        ],
        correctAnswer: 1
    },
    {
        id: 5,
        section: "Pengetahuan Umum",
        question: "Ibu kota Indonesia adalah...",
        options: [
            "Jakarta",
            "Surabaya",
            "Bandung",
            "Nusantara"
        ],
        correctAnswer: 3
    }
];

export default function ExamTest() {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState<{ [key: number]: number }>({});
    const [timeLeft, setTimeLeft] = useState(90 * 60); // 90 minutes in seconds
    const [showSubmitDialog, setShowSubmitDialog] = useState(false);

    // Timer countdown
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit(); // Auto-submit when time's up
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleAnswer = (questionId: number, answerIndex: number) => {
        setAnswers({ ...answers, [questionId]: answerIndex });
    };

    const handleSubmit = () => {
        // Calculate score
        let score = 0;
        examQuestions.forEach((q) => {
            if (answers[q.id] === q.correctAnswer) {
                score += 1;
            }
        });

        const percentage = Math.round((score / examQuestions.length) * 100);

        if (confirm(`Ujian selesai!\n\nSkor Anda: ${score}/${examQuestions.length} (${percentage}%) \nKlik OK untuk menyimpan hasil.`)) {
            router.post('/exam/submit', {
                answers: answers,
                score: percentage
            });
        }
    };

    const answeredCount = Object.keys(answers).length;
    const progress = (answeredCount / examQuestions.length) * 100;

    const currentQ = examQuestions[currentQuestion];
    const userAnswer = answers[currentQ.id];

    return (
        <AppLayout breadcrumbs={[{ title: 'Ujian Mandiri', href: '/exam/start' }]}>
            <Head title="Ujian Mandiri ITH" />

            <div className="min-h-screen bg-gray-50 p-4">
                <div className="max-w-5xl mx-auto">
                    {/* Header with Timer */}
                    <Card className="mb-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white border-0">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h1 className="text-xl font-bold">Ujian Seleksi Mandiri ITH 2025</h1>
                                    <p className="text-sm text-blue-100">Institut Teknologi Habibie</p>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-center gap-2 justify-end">
                                        <Clock className="w-5 h-5" />
                                        <span className="text-2xl font-mono font-bold">
                                            {formatTime(timeLeft)}
                                        </span>
                                    </div>
                                    <p className="text-xs text-blue-100 mt-1">Waktu Tersisa</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Progress Bar */}
                    <Card className="mb-4">
                        <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium">Progress Pengerjaan</span>
                                <span className="text-sm text-gray-600">
                                    {answeredCount}/{examQuestions.length} Soal
                                </span>
                            </div>
                            <Progress value={progress} className="h-2" />
                        </CardContent>
                    </Card>

                    {/* Question Card */}
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="text-lg">
                                        Soal {currentQuestion + 1} dari {examQuestions.length}
                                    </CardTitle>
                                    <CardDescription>{currentQ.section}</CardDescription>
                                </div>
                                {userAnswer !== undefined && (
                                    <CheckCircle2 className="text-green-600 w-6 h-6" />
                                )}
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Question */}
                            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded">
                                <p className="text-gray-800 font-medium">{currentQ.question}</p>
                            </div>

                            {/* Answer Options */}
                            <RadioGroup
                                value={userAnswer?.toString()}
                                onValueChange={(value) => handleAnswer(currentQ.id, parseInt(value))}
                            >
                                <div className="space-y-3">
                                    {currentQ.options.map((option, index) => (
                                        <div
                                            key={index}
                                            className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${userAnswer === index
                                                ? 'border-blue-600 bg-blue-50'
                                                : 'border-gray-200 hover:border-blue-300'
                                                }`}
                                            onClick={() => handleAnswer(currentQ.id, index)}
                                        >
                                            <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                                            <Label
                                                htmlFor={`option-${index}`}
                                                className="flex-1 cursor-pointer text-gray-700"
                                            >
                                                <span className="font-semibold mr-2">
                                                    {String.fromCharCode(65 + index)}.
                                                </span>
                                                {option}
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                            </RadioGroup>

                            {/* Navigation Buttons */}
                            <div className="flex items-center justify-between pt-6 border-t">
                                <Button
                                    variant="outline"
                                    onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                                    disabled={currentQuestion === 0}
                                >
                                    <ChevronLeft className="w-4 h-4 mr-1" />
                                    Sebelumnya
                                </Button>

                                <div className="flex gap-2">
                                    {examQuestions.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setCurrentQuestion(index)}
                                            className={`w-8 h-8 rounded text-xs font-bold transition-all ${index === currentQuestion
                                                ? 'bg-blue-600 text-white'
                                                : answers[index + 1] !== undefined
                                                    ? 'bg-green-500 text-white'
                                                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                                                }`}
                                        >
                                            {index + 1}
                                        </button>
                                    ))}
                                </div>

                                {currentQuestion === examQuestions.length - 1 ? (
                                    <Button
                                        className="bg-green-600 hover:bg-green-700"
                                        onClick={() => setShowSubmitDialog(true)}
                                    >
                                        Selesai & Submit
                                        <CheckCircle2 className="w-4 h-4 ml-1" />
                                    </Button>
                                ) : (
                                    <Button
                                        onClick={() =>
                                            setCurrentQuestion(Math.min(examQuestions.length - 1, currentQuestion + 1))
                                        }
                                    >
                                        Selanjutnya
                                        <ChevronRight className="w-4 h-4 ml-1" />
                                    </Button>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Submit Confirmation Dialog */}
                    {showSubmitDialog && (
                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                            <Card className="max-w-md w-full">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-yellow-600">
                                        <AlertCircle className="w-6 h-6" />
                                        Konfirmasi Submit Ujian
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-gray-700">
                                        Anda telah menjawab <strong>{answeredCount}</strong> dari{' '}
                                        <strong>{examQuestions.length}</strong> soal.
                                    </p>
                                    {answeredCount < examQuestions.length && (
                                        <p className="text-red-600 text-sm">
                                            ⚠️ Masih ada {examQuestions.length - answeredCount} soal yang belum dijawab!
                                        </p>
                                    )}
                                    <p className="text-gray-600 text-sm">
                                        Setelah submit, Anda tidak dapat mengubah jawaban lagi. Yakin ingin submit?
                                    </p>
                                    <div className="flex gap-3">
                                        <Button
                                            variant="outline"
                                            className="flex-1"
                                            onClick={() => setShowSubmitDialog(false)}
                                        >
                                            Batal
                                        </Button>
                                        <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={handleSubmit}>
                                            Ya, Submit
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    )}

                    {/* Warning for unanswered */}
                    {answeredCount < examQuestions.length && (
                        <Card className="mt-4 border-yellow-200 bg-yellow-50">
                            <CardContent className="p-4">
                                <p className="text-sm text-yellow-800">
                                    <AlertCircle className="w-4 h-4 inline mr-2" />
                                    Anda masih memiliki <strong>{examQuestions.length - answeredCount}</strong> soal yang
                                    belum dijawab. Gunakan navigasi nomor soal di atas untuk melompat ke soal tertentu.
                                </p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
