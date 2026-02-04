<?php

namespace Tests\Feature\Auth;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RegistrationTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_screen_can_be_rendered()
    {
        $response = $this->get(route('register'));

        $response->assertStatus(200);
    }

    public function test_new_users_can_register()
    {
        $response = $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@holychild.edu.ph',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        // After registration, user is created but not logged in (requires email verification)
        $response->assertRedirect();
        $this->assertDatabaseHas('users', [
            'email' => 'test@holychild.edu.ph',
        ]);
    }
}
