<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    public function handle(Request $request, Closure $next, $role): Response
    {
        $currentUserId = $request->header('x-user-id');
        $currentUserRole = $request->header('x-user-role');

        if (!$currentUserId || !$currentUserRole) {
            return response()->json([
                'status' => 'error',
                'message' => 'Unauthorized! Akses harus melalui API Gateway.'
            ], 401);
        }

        if ($currentUserRole !== $role) {
            return response()->json([
                'status' => 'error',
                'message' => 'Akses ditolak! Anda tidak memiliki hak akses (' . $role . ').'
            ], 403);
        }

        return $next($request);
    }
}