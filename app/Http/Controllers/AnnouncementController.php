<?php

namespace App\Http\Controllers;

use App\Models\Biodata;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AnnouncementController extends Controller
{
    /**
     * Show announcement page for participant
     */
    public function index()
    {
        $user = Auth::user();
        $biodata = Biodata::where('user_id', $user->id)->first();

        // Check if announcement is published
        if (!$biodata || !$biodata->announcement_published) {
            return Inertia::render('Announcement/Index', [
                'biodata' => $biodata,
                'announcementPublished' => false
            ]);
        }

        return Inertia::render('Announcement/Index', [
            'biodata' => $biodata,
            'announcementPublished' => true
        ]);
    }
}
