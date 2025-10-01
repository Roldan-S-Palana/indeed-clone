<script lang="ts">
  import { onMount } from 'svelte';
  import { writable } from 'svelte/store';
  import { browser } from '$app/environment';

  // Dark mode store
  const darkMode = writable(false);

  let user: any = null;

  // Reactive dark mode state
  $: isDark = $darkMode;

  onMount(() => {
    if (!browser) return; // Skip on server

    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme');
    const initialDark = savedTheme === 'dark';
    darkMode.set(initialDark);

    // Apply initial theme
    updateTheme(initialDark);

    // Check if user is logged in
    const userStr = localStorage.getItem('user');
    if (userStr) {
      user = JSON.parse(userStr);
    }
  });

  // Update theme when dark mode changes (only on client)
  $: if (browser) updateTheme(isDark);

  function updateTheme(dark: boolean) {
    if (!browser) return; // Safety check

    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  function toggleDarkMode() {
    if (!browser) return;

    darkMode.update(current => !current);
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    user = null;
    window.location.href = '/';
  }
</script>

<nav class="bg-white dark:bg-gray-900 shadow-sm border-b border-gray-200 dark:border-gray-700">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <!-- Left side: Logo and navigation links -->
      <div class="flex items-center space-x-8">
        <!-- Logo -->
        <a href="/" class="text-2xl font-bold text-blue-600 dark:text-blue-400">
          Indeed-clone
        </a>

        <!-- Navigation links -->
        <div class="hidden md:flex space-x-6">
          <a
            href="/"
            class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 text-sm font-medium border-b-2 border-transparent hover:border-blue-600 dark:hover:border-blue-400 transition-colors duration-200"
          >
            Home
          </a>
          <a
            href="/company-reviews"
            class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 text-sm font-medium border-b-2 border-transparent hover:border-blue-600 dark:hover:border-blue-400 transition-colors duration-200"
          >
            Company Reviews
          </a>
          <a
            href="/find-salary"
            class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 text-sm font-medium border-b-2 border-transparent hover:border-blue-600 dark:hover:border-blue-400 transition-colors duration-200"
          >
            Find Salary
          </a>
        </div>
      </div>

      <!-- Right side: Dark mode toggle, Sign in, Employers -->
      <div class="flex items-center space-x-4">
        <!-- Dark mode toggle -->
        <button
          on:click={toggleDarkMode}
          class="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
          aria-label="Toggle dark mode"
        >
          {#if isDark}
            <!-- Sun icon for light mode -->
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clip-rule="evenodd" />
            </svg>
          {:else}
            <!-- Moon icon for dark mode -->
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          {/if}
        </button>

        {#if user}
          <!-- User is logged in -->
          <span class="text-gray-600 dark:text-gray-300 px-3 py-2 text-sm">
            Welcome, {user.name}
          </span>
          <button
            on:click={logout}
            class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 px-3 py-2 text-sm font-medium transition-colors duration-200"
          >
            Logout
          </button>
        {:else}
          <!-- User is not logged in -->
          <a
            href="/login"
            class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 px-3 py-2 text-sm font-semibold transition-colors duration-200"
          >
            Sign in
          </a>
        {/if}

        <!-- Separator -->
        <span class="text-gray-400 dark:text-gray-500">|</span>

        <!-- Employers/Post Job -->
        <a
          href="/employers"
          class="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 text-sm font-medium transition-colors duration-200"
        >
          Employers/Post Job
        </a>
      </div>
    </div>
  </div>
</nav>