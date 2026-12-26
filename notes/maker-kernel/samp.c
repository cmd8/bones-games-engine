#define _GNU_SOURCE
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/time.h>
#include <ucontext.h>
#include <link.h>
static unsigned long pc[200000]; static volatile int n;
static void h(int s, siginfo_t*i, void*c){ if(n<200000) pc[n++]=((ucontext_t*)c)->uc_mcontext.pc; }
static unsigned long base; static int cb(struct dl_phdr_info*i,size_t s,void*d){ if(!base&&(!i->dlpi_name||!*i->dlpi_name)) base=i->dlpi_addr; return 0; }
static void end(void){ struct itimerval z={0}; setitimer(ITIMER_PROF,&z,0); FILE*f=fopen(getenv("SAMP"),"w"); for(int k=0;k<n;k++) fprintf(f,"%lx\n",pc[k]-base); fclose(f);}
__attribute__((constructor)) static void go(void){ dl_iterate_phdr(cb,0); struct sigaction a={0}; a.sa_sigaction=h; a.sa_flags=SA_SIGINFO|SA_RESTART; sigaction(SIGPROF,&a,0); struct itimerval t={{0,2000},{0,2000}}; setitimer(ITIMER_PROF,&t,0); atexit(end);}
