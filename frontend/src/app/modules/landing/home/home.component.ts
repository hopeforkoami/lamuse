import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Router, RouterLink } from '@angular/router';
import { StoreService } from 'app/core/store/store.service';
import { CartService } from 'app/core/cart/cart.service';

@Component({
    selector     : 'landing-home',
    templateUrl  : './home.component.html',
    encapsulation: ViewEncapsulation.None,
    standalone   : true,
    imports      : [
        CommonModule,
        MatButtonModule,
        RouterLink,
        MatIconModule,
        MatCardModule,
        MatInputModule,
        MatFormFieldModule
    ],
    styles: [`
        landing-home {
            width: 100%;
        }
        .animate-pulse {
            animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
            0%, 100% { opacity: 0.15; transform: scale(1); }
            50% { opacity: 0.3; transform: scale(1.1); }
        }
    `]
})
export class LandingHomeComponent implements OnInit
{
    songs: any[] = [];
    trendingSongs: any[] = [];
    newReleases: any[] = [];
    categories: any[] = [];
    featuredArtists: any[] = [];

    /**
     * Constructor
     */
    constructor(
        private _storeService: StoreService,
        private _cartService: CartService,
        private _router: Router
    )
    {
    }

    ngOnInit(): void {
        this._storeService.getSongs().subscribe((data) => {
            this.songs = data;
            // Mocking some data for the landing page sections
            this.trendingSongs = this.songs.slice(0, 4);
            this.newReleases = this.songs.slice(0, 6);
        });

        // Mock categories
        this.categories = [
            { name: 'Gospel / Worship', count: 124, color: 'bg-blue-600', icon: 'heroicons_outline:fire' },
            { name: 'Afro / Urban', count: 86, color: 'bg-purple-600', icon: 'heroicons_outline:sparkles' },
            { name: 'Instrumental', count: 42, color: 'bg-orange-600', icon: 'heroicons_outline:musical-note' },
            { name: 'Louange', count: 95, color: 'bg-pink-600', icon: 'heroicons_outline:heart' },
            { name: 'Chill / Relax', count: 31, color: 'bg-teal-600', icon: 'heroicons_outline:sun' }
        ];

        // Mock artists
        this.featuredArtists = [
            { name: 'Artist Name 1', country: 'France', stars: 5, avatar: 'assets/images/avatars/male-01.jpg' },
            { name: 'Artist Name 2', country: 'Nigeria', stars: 4, avatar: 'assets/images/avatars/female-01.jpg' },
            { name: 'Artist Name 3', country: 'Congo', stars: 5, avatar: 'assets/images/avatars/male-02.jpg' },
            { name: 'Artist Name 4', country: 'USA', stars: 4, avatar: 'assets/images/avatars/female-02.jpg' }
        ];
    }

    addToCart(song: any): void {
        this._cartService.addToCart(song);
        this._router.navigateByUrl('/checkout');
    }

    scrollTo(elementId: string): void {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
}
