import React from "react";
import { Summary, TestResult, toFixed } from "../lib/simulate";

export function SummaryTable({ data, title }: { data: Summary[]; title: string }) {
  return (
    <div>
      <h3>{title}</h3>
      <table>
        <thead>
          <tr>
            <th>Group</th>
            <th>n</th>
            <th>Mean</th>
            <th>SD</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              <td>{row.group}</td>
              <td>{row.n}</td>
              <td>{toFixed(row.mean)}</td>
              <td>{toFixed(row.sd)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TestTable({ tests, title }: { tests: TestResult[]; title: string }) {
  return (
    <div>
      <h3>{title}</h3>
      <table>
        <thead>
          <tr>
            <th>Variable</th>
            <th>Comparison</th>
            <th>t</th>
            <th>df</th>
            <th>p</th>
            <th>Effect (d)</th>
            <th>Sig</th>
          </tr>
        </thead>
        <tbody>
          {tests.map((t, idx) => (
            <tr key={idx}>
              <td>{t.variable}</td>
              <td>{t.comparison}</td>
              <td>{toFixed(t.statistic, 2)}</td>
              <td>{toFixed(t.df, 0)}</td>
              <td>{t.p < 0.001 ? "< .001" : toFixed(t.p, 3)}</td>
              <td>{t.cohenD !== undefined ? toFixed(t.cohenD, 2) : "?"}</td>
              <td>
                <span className="badge">{t.interpretation}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

