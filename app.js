(function () {
  'use strict';

  var app = angular.module('investApp', ['ngRoute']);

  app.config(['$routeProvider', function ($routeProvider) {
    $routeProvider
      .when('/', {
        templateUrl: 'home.html',
        controller: 'HomeCtrl'
      })
      .when('/stocks', {
        templateUrl: 'stocks.html',
        controller: 'StocksCtrl'
      })
      .when('/funds', {
        templateUrl: 'funds.html',
        controller: 'FundsCtrl'
      })
      .when('/compare', {
        templateUrl: 'compare.html',
        controller: 'CompareCtrl'
      })
      .otherwise({ redirectTo: '/' });
  }]);

  // Dummy data for stocks and mutual funds
  var STOCKS = [
    { id: 1, name: 'Alpha Tech', sector: 'Technology', price: 980.5, oneYearReturn: 32, threeYearReturn: 75, risk: 'High', horizon: '3–5 years' },
    { id: 2, name: 'Green Energy Co', sector: 'Energy', price: 420.3, oneYearReturn: 28, threeYearReturn: 60, risk: 'Medium', horizon: '3–5 years' },
    { id: 3, name: 'Blue Bank', sector: 'Banking', price: 720.0, oneYearReturn: 18, threeYearReturn: 40, risk: 'Medium', horizon: '2–4 years' },
    { id: 4, name: 'Urban Realty', sector: 'Real Estate', price: 360.9, oneYearReturn: 22, threeYearReturn: 52, risk: 'Medium', horizon: '4–6 years' },
    { id: 5, name: 'Fast Retail', sector: 'Consumer', price: 510.2, oneYearReturn: 26, threeYearReturn: 58, risk: 'High', horizon: '3–5 years' },
    { id: 6, name: 'Safe Utilities', sector: 'Utilities', price: 250.0, oneYearReturn: 14, threeYearReturn: 30, risk: 'Low', horizon: '2–3 years' }
  ];

  var FUNDS = [
    { id: 1, name: 'Growth Opportunities Fund', category: 'Equity - Large & Mid Cap', nav: 185.6, oneYearReturn: 24, threeYearReturn: 55, risk: 'Medium', horizon: '5+ years' },
    { id: 2, name: 'Balanced Advantage Fund', category: 'Hybrid - Balanced', nav: 132.4, oneYearReturn: 18, threeYearReturn: 38, risk: 'Low', horizon: '3–5 years' },
    { id: 3, name: 'Aggressive Equity Fund', category: 'Equity - Small Cap', nav: 95.7, oneYearReturn: 30, threeYearReturn: 70, risk: 'High', horizon: '7+ years' },
    { id: 4, name: 'Bluechip Index Fund', category: 'Equity - Index', nav: 76.2, oneYearReturn: 20, threeYearReturn: 45, risk: 'Medium', horizon: '5+ years' },
    { id: 5, name: 'Corporate Bond Fund', category: 'Debt - Corporate', nav: 28.9, oneYearReturn: 11, threeYearReturn: 25, risk: 'Low', horizon: '2–4 years' }
  ];

  app.controller('NavCtrl', ['$scope', '$location', function ($scope, $location) {
    $scope.isActive = function (path) {
      return $location.path() === path;
    };
  }]);

  app.controller('HomeCtrl', ['$scope', function ($scope) {
    $scope.stocks = STOCKS;
    $scope.funds = FUNDS;

    // Simple "best option" logic: highest 3Y return, then lower risk wins
    var combined = [];
    STOCKS.forEach(function (s) {
      combined.push({
        type: 'Stock',
        name: s.name,
        threeYearReturn: s.threeYearReturn,
        risk: s.risk,
        horizon: s.horizon,
        description: s.sector + ' sector stock with strong return potential.'
      });
    });
    FUNDS.forEach(function (f) {
      combined.push({
        type: 'Mutual Fund',
        name: f.name,
        threeYearReturn: f.threeYearReturn,
        risk: f.risk,
        horizon: f.horizon,
        description: f.category + ' fund aimed at diversified growth.'
      });
    });

    var riskScore = { 'Low': 1, 'Medium': 2, 'High': 3 };
    combined.sort(function (a, b) {
      if (b.threeYearReturn !== a.threeYearReturn) {
        return b.threeYearReturn - a.threeYearReturn;
      }
      return riskScore[a.risk] - riskScore[b.risk];
    });

    $scope.bestOption = combined[0];
  }]);

  app.controller('StocksCtrl', ['$scope', function ($scope) {
    $scope.stocks = STOCKS;
    $scope.searchText = '';
    $scope.selectedSector = '';
    $scope.selectedRisk = '';
    $scope.sortKey = '-oneYearReturn';

    $scope.sectors = uniqueValues(STOCKS, 'sector');
    $scope.risks = uniqueValues(STOCKS.concat(FUNDS), 'risk');

    $scope.filteredStocks = function () {
      return $scope.stocks.filter(function (s) {
        var matchesSearch =
          !$scope.searchText ||
          (s.name.toLowerCase().indexOf($scope.searchText.toLowerCase()) !== -1) ||
          (s.sector.toLowerCase().indexOf($scope.searchText.toLowerCase()) !== -1);

        var matchesSector =
          !$scope.selectedSector || s.sector === $scope.selectedSector;

        var matchesRisk =
          !$scope.selectedRisk || s.risk === $scope.selectedRisk;

        return matchesSearch && matchesSector && matchesRisk;
      });
    };
  }]);

  app.controller('FundsCtrl', ['$scope', function ($scope) {
    $scope.funds = FUNDS;
    $scope.searchText = '';
    $scope.selectedCategory = '';
    $scope.selectedRisk = '';
    $scope.sortKey = '-oneYearReturn';

    $scope.categories = uniqueValues(FUNDS, 'category');
    $scope.risks = uniqueValues(STOCKS.concat(FUNDS), 'risk');

    $scope.filteredFunds = function () {
      return $scope.funds.filter(function (f) {
        var matchesSearch =
          !$scope.searchText ||
          (f.name.toLowerCase().indexOf($scope.searchText.toLowerCase()) !== -1) ||
          (f.category.toLowerCase().indexOf($scope.searchText.toLowerCase()) !== -1);

        var matchesCategory =
          !$scope.selectedCategory || f.category === $scope.selectedCategory;

        var matchesRisk =
          !$scope.selectedRisk || f.risk === $scope.selectedRisk;

        return matchesSearch && matchesCategory && matchesRisk;
      });
    };
  }]);

  app.controller('CompareCtrl', ['$scope', function ($scope) {
    $scope.stocks = STOCKS;
    $scope.funds = FUNDS;
    $scope.selectedStock = STOCKS[0];
    $scope.selectedFund = FUNDS[0];

    var riskScore = { 'Low': 1, 'Medium': 2, 'High': 3 };

    $scope.comparisonBest = function () {
      if (!$scope.selectedStock || !$scope.selectedFund) {
        return null;
      }
      var a = {
        name: $scope.selectedStock.name,
        type: 'Stock',
        threeYearReturn: $scope.selectedStock.threeYearReturn,
        riskScore: riskScore[$scope.selectedStock.risk]
      };
      var b = {
        name: $scope.selectedFund.name,
        type: 'Mutual Fund',
        threeYearReturn: $scope.selectedFund.threeYearReturn,
        riskScore: riskScore[$scope.selectedFund.risk]
      };

      if (a.threeYearReturn > b.threeYearReturn) {
        return a;
      }
      if (b.threeYearReturn > a.threeYearReturn) {
        return b;
      }
      return a.riskScore <= b.riskScore ? a : b;
    };
  }]);

  function uniqueValues(list, key) {
    var map = {};
    list.forEach(function (item) {
      map[item[key]] = true;
    });
    return Object.keys(map);
  }
})();

