import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminLayout } from './layouts/AdminLayout';
import { Login } from './pages/Login';
import { PilgrimsPage } from './pages/PilgrimsPage';
import { PilgrimFormPage } from './pages/PilgrimFormPage';
import { UsersPage } from './pages/UsersPage';
import { UserFormPage } from './pages/UserFormPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { ReservationFormPage } from './pages/ReservationFormPage';
import { ProfilePage } from './pages/ProfilePage';
import { PackagesPage } from './pages/PackagesPage';
import { PackageFormPage } from './pages/PackageFormPage';
import { EventsPage } from './pages/EventsPage';
import { EventFormPage } from './pages/EventFormPage';
import { HotelsPage } from './pages/HotelsPage';
import { HotelFormPage } from './pages/HotelFormPage';
import { HotelRoomsPage } from './pages/HotelRoomsPage';
import { RoomFormPage } from './pages/RoomFormPage';
import { TransportsPage } from './pages/TransportsPage';
import { TransportFormPage } from './pages/TransportFormPage';
import PassportPage from './pages/PassportPage';
import { RelationshipManagerPage } from './pages/RelationshipManagerPage';
import { AlertsPage } from './pages/AlertsPage';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: 'pilgrims',
        element: <PilgrimsPage />,
      },
      {
        path: 'pilgrims/create',
        element: <PilgrimFormPage />,
      },
      {
        path: 'pilgrims/:id/edit',
        element: <PilgrimFormPage />,
      },
        // Utilisateurs (Users) management
        {
          path: 'utilisateurs',
          element: <UsersPage />,
        },
        {
          path: 'utilisateurs/create',
          element: <UserFormPage />,
        },
        {
          path: 'utilisateurs/:id/edit',
          element: <UserFormPage />,
        },
        {
          path: 'reservations',
          element: <ReservationsPage />,
        },
        {
          path: 'packages',
          element: <PackagesPage />,
        },
        {
          path: 'packages/create',
          element: <PackageFormPage />,
        },
        {
          path: 'packages/:id/edit',
          element: <PackageFormPage />,
        },
        {
          path: 'events',
          element: <EventsPage />,
        },
        {
          path: 'events/create',
          element: <EventFormPage />,
        },
        {
          path: 'events/:id/edit',
          element: <EventFormPage />,
        },
        {
          path: 'reservations/create',
          element: <ReservationFormPage />,
        },
        {
          path: 'reservations/:id/edit',
          element: <ReservationFormPage />,
        },
        {
          path: 'profile',
          element: <ProfilePage />,
        },
        {
          path: 'relationships',
          element: <RelationshipManagerPage />,
        },
        // Hotels management
        {
          path: 'hotels',
          element: <HotelsPage />,
        },
        {
          path: 'hotels/new',
          element: <HotelFormPage />,
        },
        {
          path: 'hotels/:id',
          element: <HotelFormPage />,
        },
        {
          path: 'hotels/:hotelId/rooms',
          element: <HotelRoomsPage />,
        },
        {
          path: 'hotels/:hotelId/rooms/new',
          element: <RoomFormPage />,
        },
        {
          path: 'hotels/:hotelId/rooms/:roomId',
          element: <RoomFormPage />,
        },
        // Transports management
        {
          path: 'transports',
          element: <TransportsPage />,
        },
        {
          path: 'transports/new',
          element: <TransportFormPage />,
        },
        {
          path: 'transports/:id',
          element: <TransportFormPage />,
        },
        {
          path: 'passport',
          element: <PassportPage />,
        },
        {
          path: 'alerts',
          element: <AlertsPage />,
        },
    ],
  },
  {
    path: '/',
    element: <Navigate to="/admin" replace />,
  },
]);

export const AppRouter: React.FC = () => {
  return <RouterProvider router={router} />;
};
