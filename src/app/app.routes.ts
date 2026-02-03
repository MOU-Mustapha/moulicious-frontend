import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { nonAuthGuard } from './core/guards/non-auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/user/user.component').then((c) => c.UserComponent),
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home/home.component').then((c) => c.HomeComponent),
        pathMatch: 'full',
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./pages/about/about.component').then((c) => c.AboutComponent),
      },
      {
        path: 'help',
        loadComponent: () =>
          import('./pages/support/support.component').then(
            (c) => c.SupportComponent
          ),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./pages/authentication/register/register.component').then(
            (c) => c.RegisterComponent
          ),
        canMatch: [nonAuthGuard],
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./pages/authentication/login/login.component').then(
            (c) => c.LoginComponent
          ),
        canMatch: [nonAuthGuard],
      },
      {
        path: 'change-password',
        loadComponent: () =>
          import(
            './pages/authentication/change-password/change-password.component'
          ).then((c) => c.ChangePasswordComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'forget-password',
        loadComponent: () =>
          import(
            './pages/authentication/forget-password/forget-password.component'
          ).then((c) => c.ForgetPasswordComponent),
        canMatch: [nonAuthGuard],
      },
      {
        path: 'products-advanced-search',
        loadComponent: () =>
          import('./pages/products/products.component').then(
            (c) => c.ProductsComponent
          ),
      },
      {
        path: 'products-category',
        loadComponent: () =>
          import(
            './pages/products-by-category/products-by-category.component'
          ).then((c) => c.ProductsByCategoryComponent),
      },
      {
        path: 'products-brand',
        loadComponent: () =>
          import('./pages/products-by-brand/products-by-brand.component').then(
            (c) => c.ProductsByBrandComponent
          ),
      },
      {
        path: 'product-details',
        loadComponent: () =>
          import('./pages/product-details/product-details.component').then(
            (c) => c.ProductDetailsComponent
          ),
      },
      {
        path: 'favorite',
        loadComponent: () =>
          import('./pages/favorite/favorite.component').then(
            (c) => c.FavoriteComponent
          ),
        data: {
          roles: ['User'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'cart',
        loadComponent: () =>
          import('./pages/cart/cart.component').then((c) => c.CartComponent),
        data: {
          roles: ['User'],
        },
        canMatch: [authGuard],
      },
    ],
  },
  {
    path: 'administration',
    loadComponent: () =>
      import('./layout/admin/admin.component').then((c) => c.AdminComponent),
    children: [
      // start welcome
      {
        path: '',
        loadComponent: () =>
          import('./pages/administration/welcome/welcome.component').then(
            (c) => c.WelcomeComponent
          ),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      // end welcome
      // start roles management
      {
        path: 'roles',
        loadComponent: () =>
          import(
            './pages/administration/roles/listing-roles/listing-roles.component'
          ).then((c) => c.ListingRolesComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'roles/add-role',
        loadComponent: () =>
          import(
            './pages/administration/roles/add-role/add-role.component'
          ).then((c) => c.AddRoleComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'roles/update-role',
        loadComponent: () =>
          import(
            './pages/administration/roles/update-role/update-role.component'
          ).then((c) => c.UpdateRoleComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'roles/view-role',
        loadComponent: () =>
          import(
            './pages/administration/roles/view-role/view-role.component'
          ).then((c) => c.ViewRoleComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'roles/review-role',
        loadComponent: () =>
          import(
            './pages/administration/roles/review-role/review-role.component'
          ).then((c) => c.ReviewRoleComponent),
        data: {
          roles: ['Checker'],
        },
        canMatch: [authGuard],
      },
      // end roles management
      // start users management
      {
        path: 'users',
        loadComponent: () =>
          import(
            './pages/administration/users/listing-users/listing-users.component'
          ).then((c) => c.ListingUsersComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'users/add-user',
        loadComponent: () =>
          import(
            './pages/administration/users/add-user/add-user.component'
          ).then((c) => c.AddUserComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'users/update-user',
        loadComponent: () =>
          import(
            './pages/administration/users/update-user/update-user.component'
          ).then((c) => c.UpdateUserComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'users/view-user',
        loadComponent: () =>
          import(
            './pages/administration/users/view-user/view-user.component'
          ).then((c) => c.ViewUserComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'users/review-user',
        loadComponent: () =>
          import(
            './pages/administration/users/review-user/review-user.component'
          ).then((c) => c.ReviewUserComponent),
        data: {
          roles: ['Checker'],
        },
        canMatch: [authGuard],
      },
      // end users management
      // start brands management
      {
        path: 'brands',
        loadComponent: () =>
          import(
            './pages/administration/brands/listing-brands/listing-brands.component'
          ).then((c) => c.ListingBrandsComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'brands/add-brand',
        loadComponent: () =>
          import(
            './pages/administration/brands/add-brand/add-brand.component'
          ).then((c) => c.AddBrandComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'brands/update-brand',
        loadComponent: () =>
          import(
            './pages/administration/brands/update-brand/update-brand.component'
          ).then((c) => c.UpdateBrandComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'brands/view-brand',
        loadComponent: () =>
          import(
            './pages/administration/brands/view-brand/view-brand.component'
          ).then((c) => c.ViewBrandComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'brands/review-brand',
        loadComponent: () =>
          import(
            './pages/administration/brands/review-brand/review-brand.component'
          ).then((c) => c.ReviewBrandComponent),
        data: {
          roles: ['Checker'],
        },
        canMatch: [authGuard],
      },
      // end brands management
      // start categories management
      {
        path: 'categories',
        loadComponent: () =>
          import(
            './pages/administration/categories/listing-categories/listing-categories.component'
          ).then((c) => c.ListingCategoriesComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'categories/add-category',
        loadComponent: () =>
          import(
            './pages/administration/categories/add-category/add-category.component'
          ).then((c) => c.AddCategoryComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'categories/update-category',
        loadComponent: () =>
          import(
            './pages/administration/categories/update-category/update-category.component'
          ).then((c) => c.UpdateCategoryComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'categories/view-category',
        loadComponent: () =>
          import(
            './pages/administration/categories/view-category/view-category.component'
          ).then((c) => c.ViewCategoryComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'categories/review-category',
        loadComponent: () =>
          import(
            './pages/administration/categories/review-category/review-category.component'
          ).then((c) => c.ReviewCategoryComponent),
        data: {
          roles: ['Checker'],
        },
        canMatch: [authGuard],
      },
      // end categories management
      // start products management
      {
        path: 'products',
        loadComponent: () =>
          import(
            './pages/administration/products/listing-products/listing-products.component'
          ).then((c) => c.ListingProductsComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'products/add-product',
        loadComponent: () =>
          import(
            './pages/administration/products/add-product/add-product.component'
          ).then((c) => c.AddProductComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'products/update-product',
        loadComponent: () =>
          import(
            './pages/administration/products/update-product/update-product.component'
          ).then((c) => c.UpdateProductComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'products/view-product',
        loadComponent: () =>
          import(
            './pages/administration/products/view-product/view-product.component'
          ).then((c) => c.ViewProductComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'products/review-product',
        loadComponent: () =>
          import(
            './pages/administration/products/review-product/review-product.component'
          ).then((c) => c.ReviewProductComponent),
        data: {
          roles: ['Checker'],
        },
        canMatch: [authGuard],
      },
      // end products management
      // start banners management
      {
        path: 'banners',
        loadComponent: () =>
          import(
            './pages/administration/banners/listing-banners/listing-banners.component'
          ).then((c) => c.ListingBannersComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'banners/add-banner',
        loadComponent: () =>
          import(
            './pages/administration/banners/add-banner/add-banner.component'
          ).then((c) => c.AddBannerComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'banners/update-banner',
        loadComponent: () =>
          import(
            './pages/administration/banners/update-banner/update-banner.component'
          ).then((c) => c.UpdateBannerComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'banners/view-banner',
        loadComponent: () =>
          import(
            './pages/administration/banners/view-banner/view-banner.component'
          ).then((c) => c.ViewBannerComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'banners/review-banner',
        loadComponent: () =>
          import(
            './pages/administration/banners/review-banner/review-banner.component'
          ).then((c) => c.ReviewBannerComponent),
        data: {
          roles: ['Checker'],
        },
        canMatch: [authGuard],
      },
      // end banners management
      // start advertisements management
      {
        path: 'advertisements',
        loadComponent: () =>
          import(
            './pages/administration/advertisements/listing-advertisements/listing-advertisements.component'
          ).then((c) => c.ListingAdvertisementsComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'advertisements/add-advertisement',
        loadComponent: () =>
          import(
            './pages/administration/advertisements/add-advertisement/add-advertisement.component'
          ).then((c) => c.AddAdvertisementComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'advertisements/update-advertisement',
        loadComponent: () =>
          import(
            './pages/administration/advertisements/update-advertisement/update-advertisement.component'
          ).then((c) => c.UpdateAdvertisementComponent),
        data: {
          roles: ['Admin', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'advertisements/view-advertisement',
        loadComponent: () =>
          import(
            './pages/administration/advertisements/view-advertisement/view-advertisement.component'
          ).then((c) => c.ViewAdvertisementComponent),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
      {
        path: 'advertisements/review-advertisement',
        loadComponent: () =>
          import(
            './pages/administration/advertisements/review-advertisement/review-advertisement.component'
          ).then((c) => c.ReviewAdvertisementComponent),
        data: {
          roles: ['Checker'],
        },
        canMatch: [authGuard],
      },
      // end advertisements management
      {
        path: 'chat',
        loadComponent: () =>
          import('./pages/administration/chat/chat.component').then(
            (c) => c.ChatComponent
          ),
        data: {
          roles: ['Admin', 'Checker', 'Maker'],
        },
        canMatch: [authGuard],
      },
    ],
  },
];
