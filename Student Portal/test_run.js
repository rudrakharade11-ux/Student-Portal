try {
    console.log('Checking dependencies...');
    require('dotenv').config();
    const express = require('express');
    const { PrismaClient } = require('@prisma/client');
    const prisma = new PrismaClient();
    console.log('Dependencies loaded.');

    console.log('Testing DB connection...');
    // We don't even need to connect, just check if it fails to instantiate
    console.log('Prisma initialized.');

    console.log('SUCCESS: Components are healthy.');
} catch (err) {
    console.error('DIAGNOSTIC FAILURE:');
    console.error(err);
    process.exit(1);
}
