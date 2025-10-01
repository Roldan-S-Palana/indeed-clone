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
    fetchJobs();
  }

  function selectJob(job: any) {
    selectedJob = job;
  }
</script>

<div class="container mx-auto p-4">
  <div class="max-w-7xl mx-auto">
    <h1 class="text-3xl font-bold mb-8 text-center text-gray-900 dark:text-white">Find Your Dream Job</h1>

    <div class="border-2 border-black dark:border-white rounded-lg p-4 mb-8">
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

    <!-- Job Results Layout -->
    <div class="flex gap-6">
      <!-- Left Side: Job List -->
      <div class="flex-1 max-w-md">
        <div class="space-y-4">
          {#each jobs as job}
            <JobCard {job} isActive={selectedJob?.id === job.id} onSelect={selectJob} />
          {/each}
          {#if jobs.length === 0}
            <p class="text-gray-500 dark:text-gray-400 text-center py-8">No jobs found. Try adjusting your search.</p>
          {/if}
        </div>
      </div>

      <!-- Right Side: Job Details -->
      <div class="flex-1 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6 h-[600px]">
        <JobDetail job={selectedJob} />
      </div>
    </div>
  </div>
</div>
