<?php

namespace App\Http\Middleware;

use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        [$message, $author] = str(Inspiring::quotes()->random())->explode('-');

        // Load biodata for participants (for sidebar exam schedule nav)
        $biodata = null;
        if ($request->user() && !$request->user()->hasRole(['admin', 'operator'])) {
            $biodata = \App\Models\Biodata::with('examParticipant.examSchedule')
                ->where('user_id', $request->user()->id)
                ->first();
            
            // Inject exam participant data into biodata for compatibility
            if ($biodata && $biodata->examParticipant) {
                $biodata->setRelation('examSchedule', $biodata->examParticipant->examSchedule);
                $biodata->exam_mode = $biodata->examParticipant->exam_mode;
                $biodata->exam_schedule_id = $biodata->examParticipant->exam_schedule_id;
                $biodata->exam_started_at = $biodata->examParticipant->exam_started_at;
                $biodata->exam_completed_at = $biodata->examParticipant->exam_completed_at;
                $biodata->exam_status = $biodata->examParticipant->exam_status;
            }
        }

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'quote' => ['message' => trim($message), 'author' => trim($author)],
            'auth' => [
                'user' => $request->user() ? $request->user()->load('roles') : null,
            ],
            'biodata' => $biodata,
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
