<script lang="ts">
  import { onMount } from 'svelte';
  import JobCard from '$lib/components/JobCard.svelte';
  import JobDetail from '$lib/components/JobDetail.svelte';

  let jobTitle = '';
  let location = '';
  let jobSuggestions: string[] = [];
  let locationSuggestions: string[] = [];
  let jobs: any[] = [];
  let selectedJob: any = null;
  let hasSearched = false;

  onMount(async () => {
    try {
      // Fetch job suggestions
      const jobResponse = await fetch('http://localhost:5000/jobs/suggestions/jobs');
      if (jobResponse.ok) {
        jobSuggestions = await jobResponse.json();
      }

      // Fetch location suggestions
      const locationResponse = await fetch('http://localhost:5000/jobs/suggestions/locations');
      if (locationResponse.ok) {
        locationSuggestions = await locationResponse.json();
      }

      // Fetch initial jobs
      await fetchJobs();
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      // Fallback to hardcoded suggestions if API fails
      jobSuggestions = [
        'Software Engineer',
        'Data Analyst',
        'Product Manager',
        'Designer',
        'Marketing Specialist',
        'Sales Representative',
        'Customer Support',
        'DevOps Engineer'
      ];
      locationSuggestions = [
        'New York, NY',
        'San Francisco, CA',
        'Los Angeles, CA',
        'Chicago, IL',
        'Houston, TX',
        'Phoenix, AZ',
        'Philadelphia, PA',
        'San Antonio, TX',
        'San Diego, CA',
        'Dallas, TX',
        'Remote'
      ];
      await fetchJobs();
    }
  });

  async function fetchJobs() {
    try {
      const params = new URLSearchParams();
      if (jobTitle) params.append('title', jobTitle);
      if (location) params.append('location', location);
      const response = await fetch(`http://localhost:5000/jobs/search?${params}`);
      if (response.ok) {
        jobs = await response.json();
        if (jobs.length > 0 && !selectedJob) {
          selectedJob = jobs[0];
        }
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  }

  function handleSubmit() {
    hasSearched = true;
    fetchJobs();
  }

  function selectJob(job: any) {
    selectedJob = job;
  }

  function selectTrendingSearch(search: string) {
    // Parse the search string - assume format "title location" or just "title"
    const parts = search.split(' ');
    if (parts.includes('remote') || parts.includes('work') && parts.includes('from') && parts.includes('home')) {
      jobTitle = parts.slice(0, -1).join(' ');
      location = 'remote';
    } else {
      jobTitle = search;
      location = '';
    }
  }

  function selectTrendingJob(job: string) {
    selectTrendingSearch(job);
  }

  function selectCity(city: string) {
    location = city;
    jobTitle = '';
  }

  function selectCompany(company: string) {
    jobTitle = company;
  }
</script>

<div class="h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
  <!-- Header with title and search -->
  <header class="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
    <div class="container mx-auto px-4 py-6">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-3xl font-bold mb-6 text-center text-gray-900 dark:text-white">Find Your Dream Job</h1>

        <div class="border-2 border-black dark:border-white rounded-lg p-4">
          <form on:submit|preventDefault={handleSubmit} class="flex flex-col md:flex-row gap-4 items-center">
            <!-- Job Title Input -->
            <div class="relative flex-1">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <input
                type="text"
                bind:value={jobTitle}
                placeholder="Job title, keywords, or company"
                list="job-suggestions"
                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:border-2 focus:border-blue-500 focus:border-b-[3px] focus:ring-0"
              />
              <datalist id="job-suggestions">
                {#each jobSuggestions as suggestion}
                  <option value={suggestion} />
                {/each}
              </datalist>
            </div>

            <!-- Location Input -->
            <div class="relative flex-1">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
              </div>
              <input
                type="text"
                bind:value={location}
                placeholder="City, state, zip code, or 'remote'"
                list="location-suggestions"
                class="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:border-2 focus:border-blue-500 focus:border-b-[3px] focus:ring-0"
              />
              <datalist id="location-suggestions">
                {#each locationSuggestions as suggestion}
                  <option value={suggestion} />
                {/each}
              </datalist>
            </div>

            <!-- Find Jobs Button -->
            <button
              type="submit"
              class="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap"
            >
              Find Jobs
            </button>
          </form>
        </div>
      </div>
    </div>
  </header>

  <!-- Main content area -->
  <main class="flex flex-1 overflow-hidden justify-center">
    {#if !hasSearched}
      <!-- Welcome Banner -->
      <div class="flex-1 bg-gray-50 dark:bg-gray-900 overflow-y-auto">
        <div class="max-w-4xl mx-auto p-8">
          <!-- Welcome Section -->
          <div class="text-center mb-12">
            <div class="mb-8">
              <!-- Workers SVG Icon -->
              <svg class="w-32 h-32 mx-auto text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
              </svg>
            </div>
            <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">Welcome to Indeed!</h2>
            <p class="text-xl text-gray-600 dark:text-gray-400 mb-6">
              Create an account or sign in to see your personalized job recommendations.
            </p>
            <p class="text-lg text-gray-500 dark:text-gray-500">
              Post your resume - It only takes a few seconds
            </p>
          </div>

          <!-- Trending Section -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
            <h3 class="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">What's trending on Indeed</h3>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <!-- Trending Searches -->
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Trending Searches</h4>
                <div class="space-y-2">
                  {#each [
                    'bookkeeper remote',
                    'executive assistant remote',
                    'medical remote',
                    'urgent hiring no experience',
                    'developer remote',
                    'medical biller remote',
                    'virtual assistant no experience remote',
                    'social media manager remote',
                    'fresh graduate remote',
                    'logistics remote',
                    'no experience work from home remote',
                    'accounts payable remote',
                    'content moderator remote',
                    'writer remote',
                    'video editor remote',
                    'bookkeeper work from home remote',
                    'data analyst remote',
                    'non voice remote',
                    'sales remote',
                    'part time job hiring manila',
                    'chat support work from home remote',
                    'remote remote',
                    'no experience remote',
                    'entry level remote',
                    'antipolo antipolo',
                    'customer service representative remote',
                    'encoder remote',
                    'hr remote',
                    'medical virtual assistant remote',
                    'administrative assistant remote'
                  ] as search}
                    <button
                      class="w-full text-left p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                      on:click={() => selectTrendingSearch(search)}
                    >
                      {search}
                    </button>
                  {/each}
                </div>
              </div>

              <!-- Trending Jobs -->
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Trending Jobs</h4>
                <div class="space-y-2">
                  {#each [
                    'software developer work from home',
                    'part time work from home remote',
                    'executive assistant remote',
                    'marketing work from home',
                    'graphic designer work from home',
                    'bookkeeper work from home',
                    'part time work from home',
                    'virtual assistant remote',
                    'urgent hiring no experience',
                    'accountant work from home',
                    'part time remote',
                    'customer service representative work from home',
                    'work from home no experience work from home',
                    'leighton',
                    'remote dayshift',
                    'it support remote',
                    'virtual assistant wfh',
                    'data entry work from home',
                    'work from home equipment provided',
                    'marketing remote',
                    'remote work from home',
                    'accounting work from home',
                    'order entry',
                    'accountant remote',
                    'non voice work from home work from home',
                    'remote work from home work from home',
                    'customer service representative remote',
                    'graphic designer remote',
                    'virtual assistant work from home',
                    'chat support remote'
                  ] as job}
                    <button
                      class="w-full text-left p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                      on:click={() => selectTrendingJob(job)}
                    >
                      {job}
                    </button>
                  {/each}
                </div>
              </div>
            </div>

            <!-- Popular Cities and Companies -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <!-- Popular Cities -->
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Popular Cities</h4>
                <div class="space-y-2">
                  {#each [
                    'cavite city',
                    'pasay',
                    'fort bonifacio',
                    'cainta',
                    'antipolo',
                    'poea canada',
                    'valenzuela',
                    'calamba city',
                    'tacloban',
                    'san mateo',
                    'caloocan',
                    'bicol',
                    'san fernando',
                    'pangasinan',
                    'bataan',
                    'baliuag',
                    'tanza',
                    'work from home',
                    'general santos',
                    'urdaneta',
                    'ormoc city',
                    'mandaluyong',
                    'silang',
                    'lucena',
                    'santa rosa city',
                    'dumaguete',
                    'zamboanga city',
                    'los baños',
                    'naga',
                    'nueva ecija'
                  ] as city}
                    <button
                      class="w-full text-left p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                      on:click={() => selectCity(city)}
                    >
                      {city}
                    </button>
                  {/each}
                </div>
              </div>

              <!-- Popular Companies -->
              <div>
                <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Popular Companies</h4>
                <div class="space-y-2">
                  <button
                    class="w-full text-left p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors"
                    on:click={() => selectCompany('royal caribbean')}
                  >
                    royal caribbean
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    {:else}
      <!-- Job Results Layout -->
      <div class="flex w-full max-w-7xl">
        <!-- Left Side: Job List -->
        <div class="w-1/3 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
          <div class="p-6">
            <div class="space-y-4">
              {#each jobs as job}
                <JobCard {job} isActive={selectedJob?.id === job.id} onSelect={selectJob} />
              {/each}
              {#if jobs.length === 0}
                <p class="text-gray-500 dark:text-gray-400 text-center py-8">No jobs found. Try adjusting your search.</p>
              {/if}
            </div>
          </div>
        </div>

        <!-- Right Side: Job Details -->
        <div class="w-2/3 bg-gray-50 dark:bg-gray-900 overflow-y-auto">
          <div class="p-6">
            <JobDetail job={selectedJob} />
          </div>
        </div>
      </div>
    {/if}
  </main>
</div>
