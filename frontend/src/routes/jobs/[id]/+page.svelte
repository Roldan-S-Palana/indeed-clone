<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';

  let job: any = null;
  let loading = true;
  let error = '';
  let user: any = null;
  let applying = false;
  let applyError = '';

  onMount(async () => {
    const jobId = $page.params.id;
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (userStr) {
      user = JSON.parse(userStr);
    }

    try {
      const response = await fetch(`http://localhost:5000/jobs/${jobId}`);
      if (response.ok) {
        job = await response.json();
      } else {
        error = 'Job not found';
      }
    } catch (err) {
      error = 'Failed to load job';
    } finally {
      loading = false;
    }
  });

  async function applyToJob() {
    if (!user) {
      alert('Please login to apply');
      return;
    }

    applying = true;
    applyError = '';
    try {
      const response = await fetch('http://localhost:5000/jobs/apply', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          job_id: job.id,
          user_id: user.id,
          cover_letter: 'I am interested in this position.' // placeholder
        })
      });
      if (response.ok) {
        alert('Application submitted successfully!');
      } else {
        const data = await response.json();
        applyError = data.error || 'Failed to apply';
      }
    } catch (err) {
      applyError = 'Failed to apply';
    } finally {
      applying = false;
    }
  }
</script>

{#if loading}
  <p>Loading job...</p>
{:else if error}
  <p class="text-red-600">{error}</p>
{:else if job}
  <div class="container mx-auto p-4 max-w-4xl">
    <div class="bg-white p-8 rounded-lg shadow-md">
      <h1 class="text-3xl font-bold text-gray-800 mb-4">{job.title}</h1>
      <p class="text-xl text-gray-600 mb-2">{job.company} - {job.location}</p>
      {#if job.salary}
        <p class="text-green-600 font-semibold text-lg mb-4">{job.salary}</p>
      {/if}
      <h2 class="text-2xl font-semibold mb-2">Job Description</h2>
      <p class="text-gray-700 mb-6 whitespace-pre-line">{job.description}</p>
      {#if job.requirements}
        <h2 class="text-2xl font-semibold mb-2">Requirements</h2>
        <p class="text-gray-700 mb-6 whitespace-pre-line">{job.requirements}</p>
      {/if}

      {#if user && user.role === 'jobseeker'}
        <div class="mt-8">
          {#if applyError}
            <p class="text-red-600 mb-4">{applyError}</p>
          {/if}
          <button
            on:click={applyToJob}
            disabled={applying}
            class="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 disabled:opacity-50"
          >
            {applying ? 'Applying...' : 'Apply Now'}
          </button>
        </div>
      {:else if !user}
        <p class="text-gray-600 mt-4">Please <a href="/login" class="text-blue-500">login</a> to apply for this job.</p>
      {/if}
    </div>
  </div>
{/if}